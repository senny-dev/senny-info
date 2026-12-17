import type { ReactNode } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';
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
 * 各ページ上部の見出し。
 * スクロールするとヘッダーの下に吸着し、説明やイラストが畳まれて細いバーになる。
 */
export function PageHeader({ eyebrow, title, lead, visual, actions }: PageHeaderProps) {
  const stuck = useScrollProgress(120) >= 1;

  return (
    <section
      className={`glass-strong sticky top-[64px] z-30 transition-[padding,background-color,box-shadow] duration-500 ease-out ${
        stuck ? 'bg-white px-6 py-3 shadow-glass-lg sm:px-8' : 'p-6 sm:p-10 lg:p-12'
      }`}
    >
      <div className={`grid items-center gap-8 transition-[gap] duration-500 lg:grid-cols-12 lg:gap-10 ${stuck ? 'gap-3' : ''}`}>
        <Reveal className="min-w-0 space-y-4 lg:col-span-7">
          <div className="text-sm font-medium text-accent-text">{eyebrow}</div>
          <h1
            className={`break-words font-medium tracking-[-0.02em] text-ink transition-[font-size,line-height] duration-500 ${
              stuck ? 'text-2xl leading-tight sm:text-3xl' : 'text-3xl leading-[1.15] sm:text-4xl lg:text-[44px]'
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
  );
}
