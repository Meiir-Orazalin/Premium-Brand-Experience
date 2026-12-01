import type { PortableTextBlock } from "@portabletext/types";
import type { Locale } from "@/i18n/locales";
import type { Feature, Copy } from "@/lib/content/editorial";
export interface Article extends Feature {
  featured: boolean;
  category: string;
  date: string;
  blocks: Record<Locale, PortableTextBlock[]>;
}
export function sampleBlocks(title: Copy, paragraph: Copy): Article["blocks"] {
  function blocks(locale: Locale): PortableTextBlock[] {
    return [title, paragraph].map((copy, i) => ({
      _type: "block",
      _key: "block" + i,
      style: i === 0 ? "h2" : "normal",
      markDefs: [],
      children: [
        { _type: "span", _key: "text", text: copy[locale], marks: [] },
      ],
    }));
  }
  return { ru: blocks("ru"), kk: blocks("kk"), en: blocks("en") };
}
export function displayDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
