import { useEffect, useState } from 'react';

/** 0（先頭）〜 1（range px スクロール済み）の進み具合 */
export function useScrollProgress(range = 160): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => setProgress(Math.min(window.scrollY / range, 1));
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [range]);

  return progress;
}
