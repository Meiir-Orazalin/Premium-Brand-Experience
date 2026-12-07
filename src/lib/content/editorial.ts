import { sampleBlocks, type Article } from "@/features/journal/model";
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
  category: string;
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
    image: "/media/menu-espresso.webp",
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
    image: "/media/menu-cappuccino.webp",
  },
  {
    slug: "americano",
    category: "black",
    title: copy("Американо", "Американо", "Americano"),
    body: copy(
      "Чёрный кофе с более лёгкой текстурой, чем у эспрессо.",
      "Эспрессоға қарағанда жеңілірек қара кофе.",
      "A black coffee with a lighter body than espresso.",
    ),
    image: "/media/menu-americano.webp",
  },
  {
    slug: "flat-white",
    category: "milk",
    title: copy("Флэт уайт", "Флэт уайт", "Flat white"),
    body: copy(
      "Выразительный кофейный вкус, гладкая текстура и тонкий слой микропены.",
      "Айқын кофе дәмі, жібектей құрылым және жұқа микрокөбік.",
      "A pronounced coffee taste, a silky texture and a thin layer of microfoam.",
    ),
    image: "/media/menu-flat-white.webp",
  },
  {
    slug: "cortado",
    category: "milk",
    title: copy("Кортадо", "Кортадо", "Cortado"),
    body: copy(
      "Короткий напиток с насыщенным кофейным вкусом и мягкой текстурой.",
      "Кофе дәмі қанық, құрылымы жұмсақ шағын сусын.",
      "A short, coffee-forward drink with a softened texture.",
    ),
    image: "/media/menu-cortado.webp",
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
    details: [
      {
        image: "/media/window-room-window.webp",
        caption: copy(
          "Зимний свет на столике у окна",
          "Терезе жанындағы үстелге түскен қысқы жарық",
          "Winter light on the window table",
        ),
      },
      {
        image: "/media/window-room-counter.webp",
        caption: copy(
          "Тёмное дерево и камень у барной стойки",
          "Бар үстеліндегі күңгірт ағаш пен тас",
          "Dark timber and stone at the coffee bar",
        ),
      },
    ],
  },
];
export const articles: Article[] = [
  {
    slug: "first-pour",
    featured: true,
    category: "ritual",
    date: "2026-11-27",
    blocks: sampleBlocks(
      copy(
        "Тишина у стойки",
        "Сөре жанындағы тыныштық",
        "Quiet at the counter",
      ),
      copy(
        "Пар поднимается и тает в свете окна. На стойке остаётся тонкий круг от чашки.",
        "Бу терезе жарығында біртіндеп сейіледі. Сөреде кесенің жұқа ізі қалады.",
        "Steam lifts and dissolves in the window light. A thin ring on the counter marks where the cup stood.",
      ),
    ),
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
    featured: false,
    category: "design",
    date: "2026-11-20",
    blocks: sampleBlocks(
      copy("След света", "Жарық ізі", "A trace of light"),
      copy(
        "Утром столешница золотистая. К вечеру тот же стол становится почти чёрным.",
        "Таңертең үстел беті алтындай жарқырайды. Кешке қарай сол ағаш қарая түседі.",
        "The tabletop glows gold in the morning. By evening the same wood is almost black.",
      ),
    ),
    title: copy("Свет у окна", "Терезе жарығы", "Window light"),
    body: copy(
      "Пока чашка остывает, тень от её ручки скользит по дереву. Неспешный взгляд на пространство вокруг кофе.",
      "Кесе суығанша тұтқасының көлеңкесі ағаш бетімен жылжиды. Кофе ішетін кеңістікке асықпай көз салу.",
      "As the cup cools, the shadow of its handle moves across the wood. A quiet look at the space around coffee.",
    ),
    image: "/media/space.webp",
  },
];
