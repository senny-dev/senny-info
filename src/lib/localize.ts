import type { Lang, Localized, NewsDetail } from './types';

/** 指定言語のテキストを返す（無ければ英語 → 日本語） */
export function pickText(value: Localized | undefined, lang: Lang): string {
  if (!value) return '';
  return value[lang] || value.en || value.ja || '';
}

/** 本文段落を返す（無ければ英語 → 日本語） */
export function pickParagraphs(detail: NewsDetail | undefined, lang: Lang): string[] {
  const body = detail?.body;
  if (!body) return [];
  return body[lang] || body.en || body.ja || [];
}
