import { photoFlight } from "./photo-flight";

interface PhotoShot {
  src: string;
  width: number;
  height: number;
  bounds: DOMRect;
}

interface DirectoryView {
  query: string;
  open: boolean;
  selected: string;
}

interface PhotoVisit {
  detailPath: string;
  listHref: string;
  cardId: string;
  scroll: number;
  cardTop?: number;
  view?: DirectoryView;
  preview?: PhotoShot;
}

// A visit lives for this document so both the return link and native history
// can restore the list before measuring the card's destination.
let visit: PhotoVisit | undefined;
let pending: { path: string; shot: PhotoShot; started: number } | undefined;
let returning:
  | {
      path: string;
      visit?: PhotoVisit;
      shot?: PhotoShot;
      started: number;
    }
  | undefined;

function visible(rect: DOMRect) {
  return rect.width > 0 && rect.bottom > 0 && rect.top < innerHeight;
}

function photograph(
  photo: HTMLImageElement | null,
  bounds?: DOMRect,
): PhotoShot | undefined {
  if (!photo?.naturalWidth) return;
  return {
    src: photo.currentSrc,
    width: photo.naturalWidth,
    height: photo.naturalHeight,
    bounds: bounds ?? photo.getBoundingClientRect(),
  };
}

// Next calls onNavigate only for same-document link navigation.
export function captureRoutePhoto(
  detailPath: string,
  cardId: string,
  view?: DirectoryView,
) {
  const photo = document.getElementById(cardId) as HTMLImageElement | null;
  const shot = photograph(photo);
  visit = {
    detailPath,
    listHref: location.pathname + location.search,
    cardId,
    scroll: scrollY,
    cardTop: photo?.closest("figure")?.getBoundingClientRect().top,
    view,
    preview: shot,
  };
  pending =
    shot && visible(shot.bounds)
      ? { path: detailPath, shot, started: performance.now() }
      : undefined;
}

export function capturePhotoReturn(
  from: string | undefined,
  to: string,
  viaLink = false,
) {
  const previous =
    visit?.detailPath === from && visit?.listHref === to ? visit : undefined;
  if (!previous && !viaLink) return;
  let shot: PhotoShot | undefined;
  const lead =
    previous && document.querySelector<HTMLImageElement>("[data-route-photo]");
  if (lead) {
    const rect = lead.getBoundingClientRect();
    // The end-of-page link is also available after the lead has scrolled
    // away. In that case, begin with the opening crop in its original place.
    const bounds = visible(rect)
      ? rect
      : new DOMRect(rect.x, rect.y + scrollY, rect.width, rect.height);
    if (visible(bounds)) {
      shot =
        photograph(lead, bounds) ??
        (previous.preview && { ...previous.preview, bounds });
    }
  }
  returning = { path: to, visit: previous, shot, started: performance.now() };
}

export function photoListHref(
  detailPath: string,
  fallback: string,
  alternative?: string,
) {
  if (visit?.detailPath !== detailPath) return fallback;
  const listPath = visit.listHref.split("?")[0];
  return listPath === fallback || listPath === alternative
    ? visit.listHref
    : fallback;
}

export function directoryView(path: string) {
  const list = returning?.visit;
  return list?.listHref.split("?")[0] === path ? list.view : undefined;
}

export function playRoutePhoto(path: string) {
  const forward = pending?.path === path ? pending : undefined;
  const reverse = returning?.path === path ? returning : undefined;
  pending = undefined;
  returning = undefined;
  if (visit && path !== visit.detailPath && path !== visit.listHref) {
    visit = undefined;
  }

  if (reverse && document.querySelector("[data-photo-list-loading]")) {
    let teardown: (() => void) | undefined;
    const observer = new MutationObserver(() => {
      if (document.querySelector("[data-photo-list-loading]")) return;
      observer.disconnect();
      if (location.pathname + location.search === reverse.path) {
        teardown = renderPhotoTransition(forward, reverse);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      teardown?.();
    };
  }
  return renderPhotoTransition(forward, reverse);
}

function renderPhotoTransition(
  forward: typeof pending,
  reverse: typeof returning,
) {
  const card = reverse?.visit
    ? (document.getElementById(reverse.visit.cardId) as HTMLImageElement | null)
    : null;
  if (reverse) {
    card
      ?.closest("[data-photo-card]")
      ?.querySelector<HTMLAnchorElement>("[data-photo-link]")
      ?.focus({ preventScroll: true });
    const cardPosition = card?.closest("figure")?.getBoundingClientRect();
    const savedTop = reverse.visit?.cardTop;
    // Keep the same card in view even if content above it reflows on return.
    const top =
      cardPosition && savedTop !== undefined
        ? scrollY + cardPosition.top - savedTop
        : (reverse.visit?.scroll ?? 0);
    window.scrollTo({ top, behavior: "instant" });
  }

  const transition = reverse ?? forward;
  const shot = transition?.shot;
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  if (
    preference.matches ||
    !shot ||
    performance.now() - transition.started > 1800
  )
    return;
  const target = reverse
    ? card
    : document.querySelector<HTMLImageElement>("[data-route-photo]");
  if (!target?.animate) return;
  const end = target.getBoundingClientRect();
  if (!visible(end)) return;
  const initialScroll = scrollY;
  const frame = document.createElement("div");
  frame.className = "route-photo-transition";
  frame.setAttribute("aria-hidden", "true");

  const photo = document.createElement("img");
  photo.alt = "";
  photo.src = shot.src;
  photo.style.width = shot.width + "px";
  photo.style.height = shot.height + "px";
  frame.append(photo);
  document.body.append(frame);

  const keyframes = photoFlight(
    shot.bounds,
    end,
    shot.width,
    shot.height,
    0.49,
  );
  const duration = 740;
  const options: KeyframeAnimationOptions = {
    duration,
    easing: "cubic-bezier(0.32, 0.72, 0.22, 1)",
    fill: "both",
  };
  const mask = frame.animate(keyframes.mask, options);
  const travel = photo.animate(keyframes.travel, options);
  const destination = target.closest("figure") ?? target;
  const removePreview = () => {
    destination.style.removeProperty("--route-photo-preview");
    target.removeEventListener("load", removePreview);
  };
  if (!target.naturalWidth) {
    // Keep the already decoded view behind the lead while its larger variant loads.
    destination.style.setProperty(
      "--route-photo-preview",
      `url(${JSON.stringify(shot.src)})`,
    );
    target.addEventListener("load", removePreview, { once: true });
  }

  const reveal = destination.animate(
    [{ opacity: 0 }, { opacity: 0, offset: 0.86 }, { opacity: 1 }],
    { duration, fill: "backwards" },
  );
  const copy = reverse
    ? target
        .closest("[data-photo-card]")
        ?.querySelector("[data-photo-card-copy]")
    : document.querySelector("[data-route-photo-copy]");
  const text = copy?.animate(
    [
      { opacity: 0.12, transform: "translateY(14px)" },
      { opacity: 0.35, transform: "translateY(8px)", offset: 0.45 },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration, easing: options.easing },
  );
  const cleanup = () => {
    mask.cancel();
    travel.cancel();
    reveal.cancel();
    text?.cancel();
    frame.remove();
    preference.removeEventListener("change", cleanup);
    window.removeEventListener("resize", cleanup);
    window.removeEventListener("scroll", onScroll);
  };
  const onScroll = () => {
    if (scrollY !== initialScroll) cleanup();
  };
  preference.addEventListener("change", cleanup);
  window.addEventListener("resize", cleanup);
  window.addEventListener("scroll", onScroll, { passive: true });
  mask.onfinish = cleanup;
  return () => {
    cleanup();
    removePreview();
  };
}
