import { useEffect, useState, type CSSProperties } from 'react';
import { useI18n } from '@/i18n/LanguageProvider';
import { useRoute, type ViewName } from '@/lib/router';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useLinkChooser } from './LinkChooser';
import { LanguageMenu } from './LanguageMenu';
import { Icon } from './Icon';
import { Logo } from './Logo';

interface NavChild {
  label: string;
  href: string;
  view: ViewName;
}
interface NavEntry {
  label: string;
  href?: string;
  view?: ViewName;
  children?: NavChild[];
}

/** メニュー（英語表記で固定） */
export const NAV: NavEntry[] = [
  {
    label: 'product',
    children: [
      { label: 'sorachat', href: '#sorachat', view: 'sorachat' },
      { label: 'sennin account', href: '#account', view: 'account' },
      { label: 'persol', href: '#persol', view: 'persol' },
    ],
  },
  { label: 'member', href: '#creator', view: 'creator' },
  { label: 'news', href: '#news', view: 'news' },
  { label: 'contact', href: '#contact', view: 'contact' },
];

const linkClass = (active: boolean) =>
  `inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition ${
    active ? 'bg-ink font-medium text-white' : 'text-ink-soft hover:bg-black/5 hover:text-ink'
  }`;

function DesktopItem({ entry, current }: { entry: NavEntry; current: ViewName }) {
  const [open, setOpen] = useState(false);

  if (!entry.children) {
    return (
      <li>
        <a href={entry.href} aria-current={entry.view === current ? 'page' : undefined} className={linkClass(entry.view === current)}>
          {entry.label}
        </a>
      </li>
    );
  }

  const active = entry.children.some((c) => c.view === current);
  return (
    <li className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button type="button" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={linkClass(active)}>
        {entry.label}
        <Icon name="expand_more" className={`text-[18px] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {/* ホバーで開く。子要素は1つずつ少しずらしてフェードイン */}
      <div className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition duration-200 ${open ? 'visible' : 'invisible'}`}>
        <ul className="min-w-[220px] space-y-1 rounded-3xl border border-ink/10 bg-white p-2 shadow-[0_20px_50px_rgba(15,17,21,0.18)]">
          {entry.children.map((child, i) => (
            <li
              key={child.href}
              className={`transition duration-300 ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}
              style={{ transitionDelay: open ? `${i * 70}ms` : '0ms' }}
            >
              <a
                href={child.href}
                aria-current={child.view === current ? 'page' : undefined}
                className={`block rounded-2xl px-4 py-2.5 text-sm transition ${
                  child.view === current ? 'bg-accent-light font-medium text-accent-text' : 'text-ink hover:bg-accent-light hover:text-accent-text'
                }`}
              >
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function MobileMenu({ open, current }: { open: boolean; current: ViewName }) {
  const [productOpen, setProductOpen] = useState(false);

  return (
    <div
      className={`absolute left-3 right-3 top-full mt-2 origin-top rounded-3xl border border-ink/10 bg-white p-3 text-ink shadow-[0_20px_50px_rgba(15,17,21,0.18)] transition duration-300 sm:left-6 sm:right-6 lg:hidden ${
        open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'
      }`}
    >
      <ul className="space-y-1">
        {NAV.map((entry, i) => {
          const itemStyle = {
            transitionDelay: open ? `${80 + i * 60}ms` : '0ms',
          };
          const itemClass = `transition duration-300 ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`;

          if (!entry.children) {
            return (
              <li key={entry.label} className={itemClass} style={itemStyle}>
                <a href={entry.href} aria-current={entry.view === current ? 'page' : undefined} className="block rounded-2xl px-4 py-3 text-base font-medium">
                  {entry.label}
                </a>
              </li>
            );
          }
          return (
            <li key={entry.label} className={itemClass} style={itemStyle}>
              <button
                type="button"
                aria-expanded={productOpen}
                onClick={() => setProductOpen((o) => !o)}
                className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-base font-medium"
              >
                {entry.label}
                <Icon name="expand_more" className={`transition-transform duration-300 ${productOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-300 ${productOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <ul className="overflow-hidden pl-3">
                  {entry.children.map((child, j) => (
                    <li key={child.href} className={`transition duration-300 ${productOpen ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'}`} style={{ transitionDelay: productOpen ? `${j * 60}ms` : '0ms' }}>
                      <a href={child.href} className="block rounded-2xl px-4 py-2.5 text-sm text-ink-soft hover:bg-accent-light hover:text-accent-text">
                        {child.label}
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
  const { t } = useI18n();
  const route = useRoute();
  const { open: openSorachat } = useLinkChooser();
  const p = useScrollProgress(160);
  const [menuOpen, setMenuOpen] = useState(false);

  // 画面が変わったらメニューを閉じる
  useEffect(() => {
    setMenuOpen(false);
  }, [route.view]);

  // スクロールで、ヘッダーが縮み、ロゴが回転する
  const headerStyle: CSSProperties = { paddingTop: `${12 - 6 * p}px` };
  const barStyle: CSSProperties = {
    height: `${56 - 8 * p}px`,
    backgroundColor: `rgba(255,255,255,${(0.6 + 0.3 * p).toFixed(2)})`,
  };
  const logoStyle: CSSProperties = {
    transform: `rotate(${p * 360}deg) scale(${(1 - 0.2 * p).toFixed(3)})`,
  };

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6" style={headerStyle}>
      <div className="glass relative mx-auto flex max-w-[1200px] items-center gap-3 rounded-full px-3 sm:px-4" style={barStyle}>
        <a href="#home" className="flex shrink-0 items-center gap-2 text-ink transition hover:opacity-70" aria-label="sennin lab">
          <Logo className="h-6 w-6 transition-transform duration-500" style={logoStyle} />
          <span className="font-brand text-[17px] font-semibold tracking-tight" style={{ opacity: 1 - 0.4 * p }}>
            sennin lab
          </span>
        </a>

        <nav aria-label="main" className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {NAV.map((entry) => (
              <DesktopItem key={entry.label} entry={entry} current={route.view} />
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={openSorachat} className="btn-primary hidden !py-2 px-4 lg:inline-flex">
            <Icon name="forum" className="text-[18px]" />
            <span>{t('ctaOpen')}</span>
          </button>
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

        <MobileMenu open={menuOpen} current={route.view} />
      </div>
    </header>
  );
}
