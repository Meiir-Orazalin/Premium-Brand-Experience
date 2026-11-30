import type { Branch } from "@/features/locations/model";
import type { Locale } from "@/i18n/locales";
export type Copy = Record<Locale, string>;
const copy = (ru: string, kk: string, en: string): Copy => ({ ru, kk, en });
export interface Feature {
  slug: string;
  title: Copy;
  body: Copy;
  image: string;
}
export interface Product extends Feature {
  featured?: boolean;
  category: "black" | "milk";
  priceKzt?: number;
  available?: boolean;
}
export const products: Product[] = [
  {
    slug: "espresso",
    featured: true,
    category: "black",
    title: copy("Эспрессо", "Эспрессо", "Espresso"),
    body: copy(
      "Короткая чашка. Долгая пауза.",
      "Шағын кесе. Ұзақ тыныс.",
      "A small cup for an unhurried pause.",
    ),
    image: "/media/espresso-study.webp",
  },
  {
    slug: "cappuccino",
    category: "milk",
    title: copy("Капучино", "Капучино", "Cappuccino"),
    body: copy(
      "Рисунок на поверхности исчезает с первым глотком.",
      "Алғашқы жұтыммен беткі өрнек жоғалады.",
      "A drawing on the surface, gone with the first sip.",
    ),
    image: "/media/coffee.webp",
  },
];
export const spaces: Branch[] = [
  {
    slug: "window-room",
    demo: true,
    title: copy("Зал у окна", "Терезе жанындағы зал", "The window room"),
    body: copy(
      "Этюд о свете, дереве и столике у окна. Концепция демонстрационного пространства.",
      "Жарық, ағаш және терезе жанындағы үстел туралы этюд. Кеңістіктің демо тұжырымдамасы.",
      "A study of light, timber and a table by the window. An illustrative space concept.",
    ),
    image: "/media/space.webp",
  },
];
export const articles: Feature[] = [
  {
    slug: "first-pour",
    title: copy(
      "До первого глотка",
      "Алғашқы жұтымға дейін",
      "Before the first sip",
    ),
    body: copy(
      "Тихий щелчок чашки о блюдце. Полоска света на столе. Иногда чашка кофе начинается задолго до первого глотка.",
      "Кесе табақшаға ақырын тиеді. Үстел үстінде жарық жолағы жатыр. Кейде кофе алғашқы жұтымнан әлдеқайда бұрын басталады.",
      "Porcelain taps against a saucer. A strip of light crosses the table. Sometimes a cup of coffee begins long before the first sip.",
    ),
    image: "/media/espresso-study.webp",
  },
  {
    slug: "window-light",
    title: copy("Свет у окна", "Терезе жарығы", "Window light"),
    body: copy(
      "Пока чашка остывает, тень от её ручки скользит по дереву. Неспешный взгляд на пространство вокруг кофе.",
      "Кесе суығанша тұтқасының көлеңкесі ағаш бетімен жылжиды. Кофе ішетін кеңістікке асықпай көз салу.",
      "As the cup cools, the shadow of its handle moves across the wood. A quiet look at the space around coffee.",
    ),
    image: "/media/space.webp",
  },
];
