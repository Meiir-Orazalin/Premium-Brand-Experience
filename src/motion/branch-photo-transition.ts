// Link's onNavigate runs only for client-side navigation. Save the rendered
// photo before Next replaces the list and apply it after the route commits.
let pending:
  | {
      path: string;
      src: string;
      width: number;
      height: number;
      bounds: DOMRect;
      started: number;
    }
  | undefined;

export function captureBranchPhoto(
  path: string,
  photo: HTMLImageElement | null,
) {
  pending = undefined;
  if (
    !photo?.naturalWidth ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const bounds = photo.getBoundingClientRect();
  if (!bounds.width || bounds.bottom <= 0 || bounds.top >= innerHeight) return;
  pending = {
    path,
    src: photo.currentSrc,
    width: photo.naturalWidth,
    height: photo.naturalHeight,
    bounds,
    started: performance.now(),
  };
}

export function playBranchPhoto(path: string) {
  const shot = pending;
  pending = undefined;
  if (shot?.path !== path || performance.now() - shot.started > 1800) return;
  const target = document.querySelector<HTMLImageElement>("[data-branch-lead]");
  if (!target?.animate) return;

  const end = target.getBoundingClientRect();
  if (!end.width || end.bottom <= 0 || end.top >= innerHeight) return;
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
  const text = document.querySelector("[data-branch-copy]")?.animate(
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
