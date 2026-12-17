import { useI18n } from '@/i18n/LanguageProvider';
import { RULES_PATH } from '@/config';
import { LanguageMenu } from './LanguageMenu';
import { Brand } from './Logo';

/** 画面最下部に密着したフッター（浮いたカードにしない） */
export function Footer() {
  const { t } = useI18n();

  const links = [
    { href: '#sorachat', label: 'sorachat' },
    { href: '#account', label: 'sennin account' },
    { href: '#news', label: 'news' },
    { href: '#creator', label: 'member' },
    { href: '#contact', label: 'contact' },
    { href: `${RULES_PATH}#terms`, label: t('linkTerms') },
  ];

  return (
    <footer className="mt-auto w-full border-t border-ink/10 bg-white/70 backdrop-blur-2xl">
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <Brand className="text-ink" />
            <nav aria-label="footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-ink">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <LanguageMenu placement="up" />
        </div>
        <p className="mt-10 text-xs text-ink-mute">{t('copyright')}</p>
      </div>
    </footer>
  );
}
