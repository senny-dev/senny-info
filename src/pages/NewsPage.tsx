import { useEffect } from 'react';
import { useI18n } from '@/i18n/LanguageProvider';
import { useAsync } from '@/hooks/useAsync';
import { loadNews, loadNewsDetails } from '@/lib/data';
import { pickParagraphs, pickText } from '@/lib/localize';
import { useRoute } from '@/lib/router';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { NewsMeta, NewsRow, StatusBox, sortNewest } from '@/components/NewsParts';
import { Reveal } from '@/components/Reveal';

/** #news → 一覧、#news/<id> → 詳細 */
export function NewsPage() {
  const route = useRoute();
  return route.newsId ? <NewsDetail id={route.newsId} /> : <NewsList />;
}

function NewsList() {
  const { t } = useI18n();
  const news = useAsync(loadNews);

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-10 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader eyebrow={t('newsEyebrow')} title={t('newsTitle')} />

      {news.loading ? (
        <StatusBox loading />
      ) : news.error ? (
        <StatusBox>{t('newsLoadError')}</StatusBox>
      ) : !news.data || news.data.length === 0 ? (
        <StatusBox>{t('newsEmpty')}</StatusBox>
      ) : (
        <div className="grid gap-4">
          {sortNewest(news.data).map((item, i) => (
            <Reveal key={item.id} delay={Math.min(i, 4) * 80}>
              <NewsRow item={item} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function NewsDetail({ id }: { id: string }) {
  const { t, lang } = useI18n();
  const news = useAsync(loadNews);
  const details = useAsync(loadNewsDetails);

  const item = news.data?.find((n) => n.id === id) ?? null;
  const title = item ? pickText(item.title, lang) : '';

  // 記事のタイトルをページタイトルにする
  useEffect(() => {
    if (title) document.title = `${title} – sennin lab`;
  }, [title]);

  const paragraphs = item ? pickParagraphs(details.data?.[id], lang) : [];
  const body = paragraphs.length > 0 ? paragraphs : item ? [pickText(item.summary, lang)] : [];

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-8 px-4 pb-16 pt-8 sm:px-6 lg:pt-12">
      <a href="#news" className="btn-glass !py-2">
        <Icon name="arrow_back" className="text-[18px]" />
        {t('newsBack')}
      </a>

      {news.loading || details.loading ? (
        <StatusBox loading />
      ) : news.error || !news.data ? (
        <StatusBox>{t('newsLoadError')}</StatusBox>
      ) : !item ? (
        <StatusBox>{t('newsNotFound')}</StatusBox>
      ) : (
        <article className="glass-strong animate-fade-up space-y-6 p-6 sm:p-10">
          <NewsMeta item={item} />
          <h1 className="text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">{title}</h1>
          <div className="space-y-4">
            {body.map((text, i) => (
              <p key={i} className="text-base leading-loose text-ink sm:text-lg">
                {text}
              </p>
            ))}
          </div>
        </article>
      )}
    </div>
  );
}
