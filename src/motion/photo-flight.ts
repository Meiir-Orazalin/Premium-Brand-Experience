// Interpolate the crop independently of the image so the photo keeps its
// intrinsic aspect ratio when the two frames have different proportions.
export function coverTransform(
  rect: DOMRect,
  width: number,
  height: number,
  verticalPosition = 0.5,
  focus = { zoom: 1, x: 0.5, y: 0.5 },
) {
  const scale = Math.max(rect.width / width, rect.height / height);
  const x = (rect.width - width * scale) / 2;
  const y = (rect.height - height * scale) * verticalPosition;
  const offsetX = rect.width * focus.x;
  const offsetY = rect.height * focus.y;
  return `translate(${rect.left + offsetX + (x - offsetX) * focus.zoom}px, ${rect.top + offsetY + (y - offsetY) * focus.zoom}px) scale(${scale * focus.zoom})`;
}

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

  return {
    mask: [from, to].map((rect) => ({ clipPath: clipPath(rect) })),
    travel: [from, to].map((rect) => ({
      transform: coverTransform(rect, width, height, verticalPosition),
    })),
  };
}
