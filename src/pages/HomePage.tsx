import { RULES_PATH } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { useAsync } from '@/hooks/useAsync';
import { loadNews } from '@/lib/data';
import { Reveal } from '@/components/Reveal';
import { NewsFeatured, NewsRow, StatusBox, sortNewest } from '@/components/NewsParts';

/**
 * ホーム：1. 今のお知らせ → 2. ヒーロー → 3. サービス → 4. 規約リンク
 */
export function HomePage() {
  const { t } = useI18n();
  const news = useAsync(loadNews);

  const items = news.data ? sortNewest(news.data) : [];
  const [featured, ...others] = items;

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-20 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      {/* 1. 今のお知らせ（最上部） */}
      <section aria-labelledby="trend-title" className="space-y-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <span className="chip">
                
                {t('trendEyebrow')}
              </span>
              <h2 id="trend-title" className="h-section">
                {t('trendTitle')}
              </h2>
            </div>
            <a href="#news" className="btn-glass">
              {t('newsMore')}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </Reveal>

        {news.loading ? (
          <div className="grid gap-4 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <StatusBox loading />
            </div>
            <div className="lg:col-span-2">
              <StatusBox loading />
            </div>
          </div>
        ) : news.error ? (
          <StatusBox>{t('newsLoadError')}</StatusBox>
        ) : !featured ? (
          <StatusBox>{t('newsEmpty')}</StatusBox>
        ) : (
          <div className="grid gap-4 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <NewsFeatured item={featured} />
            </Reveal>
            <div className="grid content-start gap-4 lg:col-span-2">
              {others.slice(0, 3).map((item, i) => (
                <Reveal key={item.id} delay={(i + 1) * 100}>
                  <NewsRow item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2. ヒーロー */}
      <section className="text-center">
        <Reveal className="mx-auto flex flex-col items-center gap-6">
          <h1 className="break-keep mx-auto max-w-[900px] text-[38px] font-medium leading-[1.12] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[64px]">
            {t('heroTitle')}
          </h1>
          <p className="break-keep mx-auto max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{t('heroSubtitle')}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a href="#links" className="btn-primary">
              {t('ctaOpen')}
              <span aria-hidden="true">→</span>
            </a>
            <a href="#account" className="btn-glass">
              {t('btnAccount')}
            </a>
          </div>
        </Reveal>

      </section>

      {/* 3. サービス */}
      <section className="space-y-8">
        <Reveal className="space-y-3 text-center">
          <p className="text-sm font-medium text-accent-text">{t('svcEyebrow')}</p>
          <h2 className="h-section">{t('svcTitle')}</h2>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          <Reveal>
            <a href="#sorachat" className="glass-strong glass-hover group flex h-full flex-col gap-5 p-7 sm:p-9">
              <h3 className="text-2xl font-medium tracking-tight text-ink">sorachat</h3>
              <p className="flex-1 text-base leading-relaxed text-ink-soft">{t('svcSorachatD')}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                {t('more')}
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={120}>
            <a href="#account" className="glass-strong glass-hover group flex h-full flex-col gap-5 p-7 sm:p-9">
              <h3 className="text-2xl font-medium tracking-tight text-ink">{t('navAccount')}</h3>
              <p className="flex-1 text-base leading-relaxed text-ink-soft">{t('svcAccountD')}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text">
                {t('more')}
                <span aria-hidden="true">→</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 4. 規約・ポリシー */}
      <Reveal>
        <section className="glass p-6 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-medium text-ink">{t('linksTitle')}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={`${RULES_PATH}#terms`} className="btn-glass !py-2">
                {t('linkTerms')}
              </a>
              <a href={`${RULES_PATH}#overview`} className="btn-glass !py-2">
                {t('linkFaq')}
              </a>
              <a href={`${RULES_PATH}#termsprivacy`} className="btn-glass !py-2">
                {t('linkPrivacy')}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
