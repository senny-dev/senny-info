import { useI18n } from '@/i18n/LanguageProvider';
import { RULES_PATH } from '@/config';
import { LanguageMenu } from './LanguageMenu';
import { Brand } from './Logo';

export function Footer() {
  const { t } = useI18n();

  const links = [
    { href: '#sorachat', label: t('navSorachat') },
    { href: '#account', label: t('navAccount') },
    { href: '#news', label: t('navNews') },
    { href: '#creator', label: t('navCreator') },
    { href: '#contact', label: t('navContact') },
    { href: `${RULES_PATH}#terms`, label: t('linkTerms') },
  ];

  return (
    <footer className="px-3 pb-6 sm:px-6">
      <div className="glass mx-auto max-w-[1200px] p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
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
        <p className="mt-8 text-xs text-ink-mute">{t('copyright')}</p>
      </div>
    </footer>
  );
}
