import type { CSSProperties } from 'react';

interface LogoProps {
  className?: string;
  style?: CSSProperties;
}

/** sennin lab のロゴマーク（currentColor で色を継承） */
export function Logo({ className = '', style }: LogoProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} fill="none" aria-hidden="true">
      <path
        d="M100 15 L166 53 L166 91 L100 129 L34 91 L34 53 L100 15 M100 85 L166 123 L166 147 L100 185 L34 147 L34 109"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** ロゴ＋サイト名 */
export function Brand({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <Logo className="h-6 w-6" />
      <span className="font-brand text-[17px] font-semibold tracking-tight">sennin lab</span>
    </span>
  );
}
