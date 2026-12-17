export const LANGS = ['ja', 'en', 'ko', 'zh-CN'] as const;
export type Lang = (typeof LANGS)[number];

/** 多言語テキスト。足りない言語は英語→日本語の順にフォールバックします */
export type Localized = Partial<Record<Lang, string>>;

/** data/news.json の1件 */
export interface NewsItem {
  id: string;
  date: string; // YYYY-MM-DD
  tag: Localized;
  title: Localized;
  summary: Localized;
}

/** data/newsdetail.json の1件（id がキー） */
export interface NewsDetail {
  body?: Partial<Record<Lang, string[]>>;
}
export type NewsDetailMap = Record<string, NewsDetail>;

/** data/sorachatlinjk.json の1件 */
export interface SorachatLink {
  id: string;
  status: string; // "available" のものだけ表示
  label: Localized;
  description: Localized;
  url: string;
}
