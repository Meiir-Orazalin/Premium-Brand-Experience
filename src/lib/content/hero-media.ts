const heroMedia = {
  brand: {
    image: "/media/hero-brand.webp",
    portrait: "/media/hero-brand-portrait.avif",
  },
  coffee: {
    image: "/media/hero-coffee.webp",
    portrait: "/media/hero-coffee-portrait.avif",
  },
  space: {
    image: "/media/hero-space.webp",
    portrait: "/media/hero-space-portrait.avif",
  },
} as const;

export const fixtureHeroMedia = heroMedia;

export function fixtureHeroPortrait(image: string) {
  return Object.values(heroMedia).find((scene) => scene.image === image)
    ?.portrait;
}
