import type { ReactNode } from 'react';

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
      <p className="break-keep text-sm leading-relaxed text-ink-soft sm:text-base">{children}</p>
    </div>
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
      <span className="break-keep text-sm leading-relaxed text-ink-soft sm:text-base">{children}</span>
    </li>
  );
}
