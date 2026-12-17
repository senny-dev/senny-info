import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import messagesJson from './messages.json';
import type { Lang } from '@/lib/types';

/**
 * 文言は src/i18n/messages.json にまとめています（日本語・English・한국어・简体中文）。
 * キーを追加するときは全言語に同じキーを入れてください。
 */
export type MessageKey = keyof (typeof messagesJson)['ja'];
type Dict = Record<MessageKey, string>;
const MESSAGES = messagesJson as Record<Lang, Dict>;

export interface LanguageOption {
  code: Lang;
  label: string;
  sub: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ja', label: '日本語', sub: 'Japanese（標準）' },
  { code: 'en', label: 'English', sub: '英語（参照訳）' },
  { code: 'ko', label: '한국어', sub: 'Korean' },
  { code: 'zh-CN', label: '简体中文', sub: 'Chinese (Simplified)' },
];

/** 指定言語で文言を取り出す（{name} の置換も行う） */
export function translate(lang: Lang, key: MessageKey, vars?: Record<string, string>): string {
  let text = MESSAGES[lang]?.[key] || MESSAGES.ja[key] || key;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replace(`{${name}}`, value);
    }
  }
  return text;
}

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey, vars?: Record<string, string>) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('ja');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((key: MessageKey, vars?: Record<string, string>) => translate(lang, key, vars), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n は LanguageProvider の内側で使ってください');
  return ctx;
}
