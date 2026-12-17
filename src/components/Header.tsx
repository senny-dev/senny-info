import { useI18n, type MessageKey } from '@/i18n/LanguageProvider';
import { useRoute, type ViewName } from '@/lib/router';
import { useLinkChooser } from './LinkChooser';
import { LanguageMenu } from './LanguageMenu';
import { Icon } from './Icon';
import { Brand } from './Logo';

const NAV: { view: ViewName; key: MessageKey }[] = [
  { view: 'home', key: 'navHome' },
  { view: 'sorachat', key: 'navSorachat' },
  { view: 'account', key: 'navAccount' },
  { view: 'news', key: 'navNews' },
  { view: 'creator', key: 'navCreator' },
  { view: 'contact', key: 'navContact' },
];

export function Header() {
  const { t } = useI18n();
  const route = useRoute();
  const { open: openSorachat } = useLinkChooser();

  const linkClass = (active: boolean) =>
    `whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm transition ${
      active ? 'bg-ink font-medium text-white shadow-sm' : 'text-ink-soft hover:bg-white/70 hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      {/* 上段：ロゴ・PC用ナビ・操作ボタン */}
      <div className="glass mx-auto flex h-14 max-w-[1200px] items-center gap-3 rounded-full px-3 sm:px-4">
        <a href="#home" className="shrink-0 text-ink transition hover:opacity-70">
          <Brand />
        </a>

        <nav aria-label={t('navHome')} className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const active = route.view === item.view;
              return (
                <li key={item.view}>
                  <a href={`#${item.view}`} aria-current={active ? 'page' : undefined} className={linkClass(active)}>
                    {t(item.key)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <button
            type="button"
            onClick={openSorachat}
            className="btn-primary hidden !py-2 px-4 sm:inline-flex"
          >
            <Icon name="forum" className="text-[18px]" />
            <span>{t('ctaOpen')}</span>
          </button>
          <LanguageMenu placement="down" />
        </div>
      </div>

      {/* 下段（スマホ・タブレット）：横スクロールのナビ */}
      <nav aria-label={t('navHome')} className="no-scrollbar mx-auto mt-2 flex max-w-[1200px] gap-2 overflow-x-auto pb-1 lg:hidden">
        {NAV.map((item) => {
          const active = route.view === item.view;
          return (
            <a
              key={item.view}
              href={`#${item.view}`}
              aria-current={active ? 'page' : undefined}
              className={`whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm shadow-sm backdrop-blur-xl transition ${
                active ? 'border-ink bg-ink font-medium text-white' : 'border-white/80 bg-white/60 text-ink-soft'
              }`}
            >
              {t(item.key)}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
