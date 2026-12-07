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

interface DirectoryVisit {
  branchPath: string;
  directoryPath: string;
  cardId: string;
  scroll: number;
  view: DirectoryView;
  preview?: PhotoShot;
}

// A visit lives for this document so both the return link and native history
// can restore the directory before measuring the card's destination.
let visit: DirectoryVisit | undefined;
let pending: { path: string; shot: PhotoShot; started: number } | undefined;
let returning:
  | {
      path: string;
      visit?: DirectoryVisit;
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
export function captureBranchPhoto(
  branchPath: string,
  cardId: string,
  view: DirectoryView,
) {
  const photo = document.getElementById(cardId) as HTMLImageElement | null;
  const shot = photograph(photo);
  visit = {
    branchPath,
    directoryPath: location.pathname,
    cardId,
    scroll: scrollY,
    view,
    preview: shot,
  };
  pending =
    shot && visible(shot.bounds)
      ? { path: branchPath, shot, started: performance.now() }
      : undefined;
}

export function captureBranchReturn(
  from: string | undefined,
  to: string,
  viaLink = false,
) {
  const previous =
    visit?.branchPath === from && visit?.directoryPath === to
      ? visit
      : undefined;
  if (!previous && !viaLink) return;
  let shot: PhotoShot | undefined;
  const lead =
    previous && document.querySelector<HTMLImageElement>("[data-branch-lead]");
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

export function directoryView(path: string) {
  return returning?.path === path ? returning.visit?.view : undefined;
}

export function playBranchPhoto(path: string, reducedMotion: boolean) {
  const forward = pending?.path === path ? pending : undefined;
  const reverse = returning?.path === path ? returning : undefined;
  pending = undefined;
  returning = undefined;
  if (visit && path !== visit.branchPath && path !== visit.directoryPath) {
    visit = undefined;
  }

  const card = reverse?.visit
    ? (document.getElementById(reverse.visit.cardId) as HTMLImageElement | null)
    : null;
  if (reverse) {
    card
      ?.closest("li")
      ?.querySelector<HTMLAnchorElement>("h2 a")
      ?.focus({ preventScroll: true });
    window.scrollTo({ top: reverse.visit?.scroll ?? 0, behavior: "instant" });
  }

  const transition = reverse ?? forward;
  const shot = transition?.shot;
  if (reducedMotion || !shot || performance.now() - transition.started > 1800)
    return;
  const target = reverse
    ? card
    : document.querySelector<HTMLImageElement>("[data-branch-lead]");
  if (!target?.animate) return;
  const end = target.getBoundingClientRect();
  if (!visible(end)) return;
  const viewport = { width: innerWidth, height: innerHeight };
  const initialScroll = scrollY;
  const { width, height } = shot;
  const frame = document.createElement("div");
  frame.className = "branch-photo-transition";
  frame.setAttribute("aria-hidden", "true");

  const photo = document.createElement("img");
  photo.alt = "";
  photo.src = shot.src;
  photo.style.width = shot.width + "px";
  photo.style.height = shot.height + "px";
  frame.append(photo);
  document.body.append(frame);

  function clip(rect: DOMRect) {
    return `inset(${rect.top}px ${viewport.width - rect.right}px ${viewport.height - rect.bottom}px ${rect.left}px)`;
  }
  function cover(rect: DOMRect) {
    const scale = Math.max(rect.width / width, rect.height / height);
    const x = rect.left + (rect.width - width * scale) / 2;
    const y = rect.top + (rect.height - height * scale) * 0.49;
    return `translate(${x}px, ${y}px) scale(${scale})`;
  }

  const duration = 740;
  const options: KeyframeAnimationOptions = {
    duration,
    easing: "cubic-bezier(0.32, 0.72, 0.22, 1)",
    fill: "both",
  };
  const mask = frame.animate(
    [{ clipPath: clip(shot.bounds) }, { clipPath: clip(end) }],
    options,
  );
  const travel = photo.animate(
    [{ transform: cover(shot.bounds) }, { transform: cover(end) }],
    options,
  );
  const destination = target.closest("figure") ?? target;
  const removePreview = () => {
    destination.style.removeProperty("--branch-preview");
    target.removeEventListener("load", removePreview);
  };
  if (!target.naturalWidth) {
    // Keep the already decoded view behind the lead while its larger variant loads.
    destination.style.setProperty(
      "--branch-preview",
      `url(${JSON.stringify(shot.src)})`,
    );
    target.addEventListener("load", removePreview, { once: true });
  }

  const reveal = destination.animate(
    [{ opacity: 0 }, { opacity: 0, offset: 0.86 }, { opacity: 1 }],
    { duration, fill: "backwards" },
  );
  const copy = reverse
    ? target.closest("li")?.querySelector("[data-branch-card-copy]")
    : document.querySelector("[data-branch-copy]");
  const text = copy?.animate(
    [
      { opacity: 0.12, transform: "translateY(14px)" },
      { opacity: 0.35, transform: "translateY(8px)", offset: 0.45 },
      { opacity: 1, transform: "translateY(0)" },
    ],
    { duration, easing: options.easing },
  );
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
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
