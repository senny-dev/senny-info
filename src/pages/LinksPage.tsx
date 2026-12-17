import { useI18n } from '@/i18n/LanguageProvider';
import { useAsync } from '@/hooks/useAsync';
import { loadSorachatLinks } from '@/lib/data';
import { pickText } from '@/lib/localize';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { StatusBox } from '@/components/NewsParts';

/** 現在利用できる sorachat のリンク一覧（個別ページ） */
export function LinksPage() {
  const { t, lang } = useI18n();
  const links = useAsync(loadSorachatLinks);
  const available = links.data?.filter((link) => link.status === 'available') ?? [];

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-10 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader eyebrow="product" title={t('chooserTitle')} lead={t('chooserDesc')} />

      {links.loading ? (
        <StatusBox loading />
      ) : links.error ? (
        <StatusBox>{t('chooserError')}</StatusBox>
      ) : available.length === 0 ? (
        <StatusBox>{t('chooserEmpty')}</StatusBox>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {available.map((link, i) => (
            <li key={link.id}>
              <Reveal delay={Math.min(i, 3) * 100}>
                <article className="glass glass-hover flex h-full flex-col gap-4 p-6 sm:p-7">
                  <h2 className="text-xl font-medium text-ink">{pickText(link.label, lang)}</h2>
                  <p className="flex-1 break-words text-sm leading-relaxed text-ink-soft sm:text-base">{pickText(link.description, lang)}</p>
                  <p className="break-all text-xs text-ink-mute">{link.url}</p>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="btn-primary self-start">
                    {t('chooserGo')} →
                  </a>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
