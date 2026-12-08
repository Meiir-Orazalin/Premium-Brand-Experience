// Interpolate the crop independently of the image so the photo keeps its
// intrinsic aspect ratio when the two frames have different proportions.
export function photoFlight(
  from: DOMRect,
  to: DOMRect,
  width: number,
  height: number,
  verticalPosition = 0.5,
) {
  const viewport = { width: innerWidth, height: innerHeight };

  function clipPath(rect: DOMRect) {
    return `inset(${rect.top}px ${viewport.width - rect.right}px ${viewport.height - rect.bottom}px ${rect.left}px)`;
  }

  function transform(rect: DOMRect) {
    const scale = Math.max(rect.width / width, rect.height / height);
    const x = rect.left + (rect.width - width * scale) / 2;
    const y = rect.top + (rect.height - height * scale) * verticalPosition;
    return `translate(${x}px, ${y}px) scale(${scale})`;
  }

  return {
    mask: [from, to].map((rect) => ({ clipPath: clipPath(rect) })),
    travel: [from, to].map((rect) => ({ transform: transform(rect) })),
  };
}
