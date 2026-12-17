import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { BrandVisual } from './Visual';

interface PageHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** ボタンなど */
  actions?: ReactNode;
}

/** 各ページ上部の見出し（右側はロゴのビジュアル） */
export function PageHeader({ eyebrow, title, lead, actions }: PageHeaderProps) {
  return (
    <section className="glass-strong relative overflow-hidden p-7 sm:p-10 lg:p-14">
      <div className="relative grid items-center gap-10 lg:grid-cols-12">
        <Reveal className="space-y-5 lg:col-span-7">
          <div className="text-sm font-medium text-accent-text">{eyebrow}</div>
          <h1 className="break-keep text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">{title}</h1>
          {lead && <p className="break-keep max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{lead}</p>}
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </Reveal>
        <Reveal delay={150} className="lg:col-span-5">
          <BrandVisual />
        </Reveal>
      </div>
    </section>
  );
}
