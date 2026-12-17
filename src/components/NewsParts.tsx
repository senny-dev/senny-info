import type { ReactNode } from 'react';
import { NEW_BADGE_DAYS } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { formatDate, isRecent } from '@/lib/date';
import { newsHref } from '@/lib/router';
import { pickText } from '@/lib/localize';
import type { NewsItem } from '@/lib/types';
import { Icon } from './Icon';

/** 新しい順に並べ替え */
export function sortNewest(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date));
}

/** 日付・カテゴリ・NEW バッジ */
export function NewsMeta({ item }: { item: NewsItem }) {
  const { lang, t } = useI18n();
  const recent = isRecent(item.date, NEW_BADGE_DAYS);
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {recent && (
        <span className="rounded-full bg-coral px-2 py-0.5 font-semibold tracking-wider text-white">{t('newBadge')}</span>
      )}
      <span className="rounded-full bg-accent-light px-2.5 py-0.5 font-medium text-accent-text">
        {pickText(item.tag, lang)}
      </span>
      <time dateTime={item.date} className="text-ink-mute">
        {formatDate(item.date)}
      </time>
    </div>
  );
}

/** トップの大きなお知らせカード（最新1件） */
export function NewsFeatured({ item }: { item: NewsItem }) {
  const { lang, t } = useI18n();
  return (
    <a
      href={newsHref(item.id)}
      className="glass-strong glass-hover group relative flex h-full flex-col justify-between gap-8 overflow-hidden p-6 sm:p-8"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/15 blur-3xl transition duration-500 group-hover:bg-accent/30" />
      <div className="relative space-y-4">
        <NewsMeta item={item} />
        <h3 className="text-2xl font-medium leading-snug tracking-tight text-ink sm:text-[30px]">
          {pickText(item.title, lang)}
        </h3>
        <p className="max-w-xl text-base leading-relaxed text-ink-soft">{pickText(item.summary, lang)}</p>
      </div>
      <span className="relative inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
        {t('readMore')}
        <Icon name="arrow_forward" className="text-[18px] transition duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}

/** お知らせの1行カード */
export function NewsRow({ item }: { item: NewsItem }) {
  const { lang } = useI18n();
  return (
    <a href={newsHref(item.id)} className="glass glass-hover block space-y-2.5 p-5">
      <NewsMeta item={item} />
      <h3 className="text-base font-medium leading-snug text-ink">{pickText(item.title, lang)}</h3>
      <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">{pickText(item.summary, lang)}</p>
    </a>
  );
}

/** 読み込み中・エラー・空の表示 */
export function StatusBox({ loading = false, children }: { loading?: boolean; children?: ReactNode }) {
  if (loading) {
    return (
      <div className="glass space-y-3 p-6" aria-busy="true">
        <div className="h-3 w-24 rounded-full bg-black/5 animate-shimmer bg-[linear-gradient(110deg,transparent_30%,rgba(255,255,255,0.8)_50%,transparent_70%)] bg-[length:200%_100%]" />
        <div className="h-5 w-3/4 rounded-full bg-black/5" />
        <div className="h-4 w-1/2 rounded-full bg-black/5" />
      </div>
    );
  }
  return <div className="glass p-6 text-sm text-ink-soft">{children}</div>;
}
