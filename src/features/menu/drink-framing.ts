// These focal points describe the current demo photographs. Other imagery
// uses a more conservative center crop.
const frames: Record<string, { zoom: number; x: number; y: number }> = {
  "/media/menu-espresso.webp": { zoom: 2.15, x: 0.49, y: 0.4 },
  "/media/menu-cappuccino.webp": { zoom: 2.35, x: 0.5, y: 0.36 },
  "/media/menu-americano.webp": { zoom: 2.2, x: 0.49, y: 0.29 },
  "/media/menu-flat-white.webp": { zoom: 3, x: 0.49, y: 0.49 },
  "/media/menu-cortado.webp": { zoom: 2.15, x: 0.49, y: 0.39 },
};

const center = { zoom: 1.45, x: 0.5, y: 0.5 };

export function drinkFraming(image: string) {
  return frames[image] ?? center;
}
