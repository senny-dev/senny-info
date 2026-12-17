import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface PageHeaderProps {
  eyebrow: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  /** ボタンなど */
  actions?: ReactNode;
}

/** 各ページ上部の見出しブロック（ガラスの大きなパネル） */
export function PageHeader({ eyebrow, title, lead, actions }: PageHeaderProps) {
  return (
    <section className="glass-strong relative overflow-hidden p-7 sm:p-10 lg:p-14">
      <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative grid items-center gap-10">
        <Reveal className="space-y-5">
          <div className="text-sm font-medium text-accent-text">{eyebrow}</div>
          <h1 className="break-keep text-4xl font-medium leading-[1.1] tracking-[-0.02em] text-ink sm:text-5xl">{title}</h1>
          {lead && <p className="break-keep max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{lead}</p>}
          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </Reveal>
      </div>
    </section>
  );
}
