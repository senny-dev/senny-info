import { useEffect, useState, type CSSProperties } from 'react';
import { CONTACT_EMAIL, RULES_PATH } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { useAsync } from '@/hooks/useAsync';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { loadNews } from '@/lib/data';
import { formatDate } from '@/lib/date';
import { pickText } from '@/lib/localize';
import { newsHref, useRoute, type ViewName } from '@/lib/router';
import { LanguageMenu } from './LanguageMenu';
import { Logo } from './Logo';

export interface NavChild {
  label: string;
  href: string;
  desc: string;
  view?: ViewName;
}
export interface NavEntry {
  label: string;
  href: string;
  view: ViewName;
  children: NavChild[];
}

/** メニュー。項目名は英語で固定。お知らせの一覧は最新3件を自動で入れる */
function useNav(): NavEntry[] {
  const { lang } = useI18n();
  const news = useAsync(loadNews);
  const latest = news.data ? [...news.data].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3) : [];

  return [
    {
      label: 'product',
      href: '#sorachat',
      view: 'sorachat',
      children: [
        { label: 'sorachat', href: '#sorachat', desc: '校内限定のチャットサービス', view: 'sorachat' },
        { label: 'sennin account', href: '#account', desc: 'OAuth 2.0 対応のアカウント', view: 'account' },
        { label: 'persol', href: '#persol', desc: '準備中', view: 'persol' },
        { label: 'available links', href: '#links', desc: 'sorachat の接続先一覧', view: 'links' },
      ],
    },
    {
      label: 'member',
      href: '#creator',
      view: 'creator',
      children: [
        { label: 'creator', href: '#creator', desc: '製作者情報', view: 'creator' },
        { label: 'terms', href: `${RULES_PATH}#terms`, desc: '利用規約' },
        { label: 'faq', href: `${RULES_PATH}#overview`, desc: 'よくある質問' },
        { label: 'privacy', href: `${RULES_PATH}#termsprivacy`, desc: 'プライバシーポリシー' },
      ],
    },
    {
      label: 'news',
      href: '#news',
      view: 'news',
      children: [
        { label: 'all news', href: '#news', desc: 'すべてのお知らせ', view: 'news' },
        ...latest.map((item) => ({
          label: pickText(item.title, lang),
          href: newsHref(item.id),
          desc: formatDate(item.date),
          view: 'news' as ViewName,
        })),
      ],
    },
    {
      label: 'contact',
      href: '#contact',
      view: 'contact',
      children: [
        { label: 'contact form', href: '#contact', desc: 'お問い合わせページ', view: 'contact' },
        { label: 'email', href: `mailto:${CONTACT_EMAIL}`, desc: CONTACT_EMAIL },
      ],
    },
  ];
}

const linkClass = (active: boolean) =>
  `inline-flex whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition ${
    active ? 'bg-ink font-medium text-white' : 'text-ink-soft hover:bg-black/5 hover:text-ink'
  }`;

/** 大きなパネル：項目にホバーすると、上から下へ降りてくる */
function MegaPanel({ entry, open }: { entry: NavEntry; open: boolean }) {
  return (
    <div
      aria-hidden={!open}
      className={`absolute inset-x-0 top-full hidden px-3 pt-3 transition-[clip-path,opacity] duration-500 ease-out sm:px-6 lg:block ${open ? '' : 'pointer-events-none'}`}
      style={{ clipPath: open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)', opacity: open ? 1 : 0 }}
    >
      <div className="mx-auto max-w-[1200px] rounded-[32px] border border-ink/10 bg-white p-8 shadow-[0_30px_60px_rgba(15,17,21,0.18)]">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-ink-mute">{entry.label}</p>
        <ul className="grid grid-cols-4 gap-3">
          {entry.children.map((child, i) => (
            <li
              key={child.href + i}
              className={`transition duration-500 ${open ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'}`}
              style={{ transitionDelay: open ? `${120 + i * 80}ms` : '0ms' }}
            >
              <a href={child.href} className="block rounded-2xl p-5 transition hover:bg-accent-light/60">
                <span className="block text-lg font-medium text-ink">{child.label}</span>
                <span className="mt-1 block break-words text-sm text-ink-soft">{child.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function MobileMenu({ open, entries }: { open: boolean; entries: NavEntry[] }) {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <div
      className={`absolute left-3 right-3 top-full mt-2 max-h-[75vh] origin-top overflow-y-auto rounded-3xl border border-ink/10 bg-white p-3 text-ink shadow-[0_20px_50px_rgba(15,17,21,0.18)] transition duration-300 sm:left-6 sm:right-6 lg:hidden ${
        open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
      }`}
    >
      <ul className="space-y-1">
        {entries.map((entry, i) => {
          const isOpen = expanded === i;
          return (
            <li
              key={entry.label}
              className={`transition duration-300 ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpanded(isOpen ? null : i)}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium"
              >
                {entry.label}
                <span className={`text-[10px] text-ink-mute transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <ul className="overflow-hidden pl-2">
                  {entry.children.map((child, j) => (
                    <li
                      key={child.href + j}
                      className={`transition duration-300 ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'}`}
                      style={{ transitionDelay: isOpen ? `${j * 60}ms` : '0ms' }}
                    >
                      <a href={child.href} className="block rounded-2xl px-4 py-2.5 hover:bg-accent-light">
                        <span className="block text-sm font-medium">{child.label}</span>
                        <span className="block break-words text-xs text-ink-mute">{child.desc}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Header() {
  const route = useRoute();
  const entries = useNav();
  const p = useScrollProgress(160);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [shownIdx, setShownIdx] = useState(0);

  // 画面が変わったら開いているメニューを閉じる
  useEffect(() => {
    setMenuOpen(false);
    setHoverIdx(null);
  }, [route.view]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHoverIdx(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // スクロールでヘッダーが縮み、ロゴが回転し、文字が消える
  const nameHidden = p > 0.5;
  const headerStyle: CSSProperties = { paddingTop: `${12 - 6 * p}px` };
  const barStyle: CSSProperties = {
    height: `${56 - 8 * p}px`,
    backgroundColor: `rgba(255,255,255,${(0.6 + 0.3 * p).toFixed(2)})`,
  };
  const logoStyle: CSSProperties = {
    transform: `rotate(${p * 360}deg) scale(${(1 - 0.2 * p).toFixed(3)})`,
  };

  const megaEntry = entries[shownIdx];
  const isActive = (entry: NavEntry) => route.view === entry.view || entry.children.some((c) => c.view === route.view);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6" style={headerStyle} onMouseLeave={() => setHoverIdx(null)}>
      <div className="glass relative mx-auto flex max-w-[1200px] items-center gap-3 rounded-full px-3 sm:px-4" style={barStyle}>
        <a href="#home" aria-label="sennin lab" className="flex shrink-0 items-center gap-2 text-ink transition hover:opacity-70">
          <Logo className="h-6 w-6 shrink-0 transition-transform duration-500" style={logoStyle} />
          <span
            className={`overflow-hidden whitespace-nowrap font-brand text-[17px] font-semibold tracking-tight transition-all duration-500 ease-out ${
              nameHidden ? 'max-w-0 -translate-x-3 opacity-0' : 'max-w-[160px] translate-x-0 opacity-100'
            }`}
          >
            sennin lab
          </span>
        </a>

        <nav aria-label="main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {entries.map((entry, i) => (
              <li
                key={entry.label}
                onMouseEnter={() => {
                  setShownIdx(i);
                  setHoverIdx(i);
                }}
                onFocus={() => {
                  setShownIdx(i);
                  setHoverIdx(i);
                }}
              >
                <a href={entry.href} aria-current={isActive(entry) ? 'page' : undefined} className={linkClass(isActive(entry))}>
                  {entry.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <LanguageMenu placement="down" />
          <button
            type="button"
            aria-label="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="relative h-10 w-10 rounded-full border border-white/80 bg-white/70 shadow-sm lg:hidden"
          >
            <span className={`absolute left-2.5 right-2.5 top-[13px] h-0.5 rounded bg-ink transition-transform duration-300 ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
            <span className={`absolute left-2.5 right-2.5 top-[19px] h-0.5 rounded bg-ink transition-opacity duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`absolute left-2.5 right-2.5 top-[25px] h-0.5 rounded bg-ink transition-transform duration-300 ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
          </button>
        </div>

        <MobileMenu open={menuOpen} entries={entries} />
      </div>

      <MegaPanel entry={megaEntry} open={hoverIdx !== null} />
    </header>
  );
}
