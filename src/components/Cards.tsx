import type { ReactNode } from 'react';
import { Icon } from './Icon';

type Tone = 'blue' | 'green' | 'red';

const TONE_CLASS: Record<Tone, string> = {
  blue: 'bg-accent-light text-accent',
  green: 'bg-[#e6f4ea] text-mint',
  red: 'bg-[#fce8e6] text-coral',
};

interface FeatureCardProps {
  icon: string;
  tone?: Tone;
  title: ReactNode;
  children: ReactNode;
}

/** アイコン付きの特徴カード */
export function FeatureCard({ icon, tone = 'blue', title, children }: FeatureCardProps) {
  return (
    <div className="glass glass-hover flex h-full flex-col gap-4 p-6">
      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${TONE_CLASS[tone]}`}>
        <Icon name={icon} className="text-[24px]" />
      </div>
      <h3 className="text-lg font-medium text-ink">{title}</h3>
      <p className="text-sm leading-relaxed text-ink-soft">{children}</p>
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
      <span className="text-sm leading-relaxed text-ink-soft sm:text-base">{children}</span>
    </li>
  );
}
