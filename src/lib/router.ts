import { useEffect, useMemo, useState } from 'react';

/** ハッシュ（#home, #news/<id> など）で切り替える画面 */
export const VIEWS = ['home', 'sorachat', 'account', 'news', 'creator', 'contact', 'persol', 'links'] as const;
export type ViewName = (typeof VIEWS)[number];

export interface Route {
  view: ViewName;
  /** #news/<id> の場合のお知らせID */
  newsId: string | null;
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function parseHash(hash: string): Route {
  const path = hash.replace(/^#/, '');
  if (path.startsWith('news/')) {
    return { view: 'news', newsId: safeDecode(path.slice(5)) };
  }
  const view = (VIEWS as readonly string[]).includes(path) ? (path as ViewName) : 'home';
  return { view, newsId: null };
}

export function newsHref(id: string): string {
  return `#news/${encodeURIComponent(id)}`;
}

export function useRoute(): Route {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onChange = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return useMemo(() => parseHash(hash), [hash]);
}
