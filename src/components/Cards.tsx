import type { ReactNode } from 'react';
import { Icon } from './Icon';

export type Tone = 'blue' | 'green' | 'red';

const TONE: Record<Tone, string> = {
  blue: 'bg-accent-light text-accent',
  green: 'bg-[#e6f4ea] text-mint',
  red: 'bg-[#fce8e6] text-coral',
};

interface FeatureCardProps {
  title: ReactNode;
  children: ReactNode;
}

/** 特徴カード（上に細いアクセントライン） */
export function FeatureCard({ title, children }: FeatureCardProps) {
  return (
    <div className="glass glass-hover flex h-full flex-col gap-4 p-6">
      <span className="block h-1.5 w-12 rounded-full bg-gradient-to-r from-accent to-mint" />
      <h3 className="text-lg font-medium text-ink">{title}</h3>
      <p className="break-words text-sm leading-relaxed text-ink-soft sm:text-[15px]">{children}</p>
    </div>
  );
}

interface ServiceCardProps {
  icon: string;
  tone: Tone;
  title: string;
  href: string;
  more: string;
  badge?: string;
  className?: string;
  children: ReactNode;
}

/** サービス紹介カード（横長：アイコン・名前・説明・リンク） */
export function ServiceCard({ icon, tone, title, href, more, badge, className = '', children }: ServiceCardProps) {
  return (
    <a href={href} className={`glass glass-hover group flex items-center gap-5 p-5 sm:p-6 ${className}`}>
      <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition duration-500 group-hover:-rotate-6 group-hover:scale-110 ${TONE[tone]}`}>
        <Icon name={icon} className="text-[26px]" />
      </span>
      <span className="min-w-0 flex-1 space-y-1.5">
        <span className="flex flex-wrap items-center gap-2">
          <span className="text-lg font-medium text-ink">{title}</span>
          {badge && <span className="chip">{badge}</span>}
        </span>
        <span className="block break-words text-sm leading-relaxed text-ink-soft">{children}</span>
      </span>
      <span className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-accent-text sm:inline-flex">
        {more}
        <span aria-hidden="true" className="transition duration-300 group-hover:translate-x-1">→</span>
      </span>
    </a>
  );
}

interface StepCardProps {
  index: number;
  children: ReactNode;
}

/** 手順カード（01, 02, …） */
export function StepCard({ index, children }: StepCardProps) {
  return (
    <li className="glass glass-hover flex h-full flex-col gap-3 p-6">
      <span className="font-brand text-sm font-medium text-accent">{String(index).padStart(2, '0')}</span>
      <span className="break-words text-sm leading-relaxed text-ink-soft sm:text-[15px]">{children}</span>
    </li>
  );
}
