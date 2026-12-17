import type { NewsDetailMap, NewsItem, SorachatLink } from './types';

const BASE = import.meta.env.BASE_URL;

async function fetchJSON<T>(path: string): Promise<T> {
  const res = await fetch(BASE + path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path} ${res.status}`);
  return (await res.json()) as T;
}

/** 一度読んだJSONはキャッシュし、失敗した場合は次回再取得します */
function cachedLoader<T>(path: string): () => Promise<T> {
  let promise: Promise<T> | null = null;
  return () => {
    if (!promise) {
      promise = fetchJSON<T>(path).catch((err: unknown) => {
        promise = null;
        throw err;
      });
    }
    return promise;
  };
}

/** お知らせ一覧（public/data/news.json） */
export const loadNews = cachedLoader<NewsItem[]>('data/news.json');

/** お知らせ本文（public/data/newsdetail.json） */
export const loadNewsDetails = cachedLoader<NewsDetailMap>('data/newsdetail.json');

/** sorachat の接続先一覧（public/data/sorachatlinjk.json） */
export const loadSorachatLinks = cachedLoader<SorachatLink[]>('data/sorachatlinjk.json');
