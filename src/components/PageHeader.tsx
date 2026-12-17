import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Collapse } from './Collapse';
import { Reveal } from './Reveal';
import { BrandVisual } from './Visual';

interface PageHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** 右側のイラスト。省略するとロゴのビジュアル */
  visual?: ReactNode;
  /** ボタンなど */
  actions?: ReactNode;
}

/**
 * ページ上部の見出し。
 * ヘッダーの下に達すると吸着し、説明やイラストが畳まれて細いバーになる。
 * 判定は IntersectionObserver で行い、状態が変わった時だけ再描画する。
 */
export function PageHeader({ eyebrow, title, lead, visual, actions }: PageHeaderProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), {
      rootMargin: '-68px 0px 0px 0px',
      threshold: 0,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="h-px" />
      <section
        style={{ top: 'var(--header-h, 68px)' }}
        className={`glass-strong sticky z-30 transition-[padding,background-color,box-shadow] duration-300 ease-out ${
          stuck ? '!rounded-2xl !bg-white px-5 py-2 shadow-glass sm:px-8 sm:py-2.5' : 'p-6 sm:p-10 lg:p-12'
        }`}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 space-y-4 lg:col-span-7">
            <Collapse open={!stuck}>
              <div className="text-sm font-medium text-accent-text">{eyebrow}</div>
            </Collapse>
            <h1
              className={`break-words font-medium tracking-[-0.02em] text-ink transition-[font-size,line-height] duration-300 ${
                stuck ? 'text-lg leading-snug sm:text-xl' : 'text-3xl leading-[1.15] sm:text-4xl lg:text-[44px]'
              }`}
            >
              {title}
            </h1>
            <Collapse open={!stuck}>
              <div className="space-y-4 pt-1">
                {lead && <p className="break-words max-w-2xl text-[15px] leading-relaxed text-ink-soft sm:text-base">{lead}</p>}
                {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
              </div>
            </Collapse>
          </Reveal>
          <Collapse open={!stuck} className="min-w-0 lg:col-span-5">
            <div className="pt-1">{visual ?? <BrandVisual />}</div>
          </Collapse>
        </div>
      </section>
    </>
  );
}
