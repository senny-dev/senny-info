import { Logo } from './Logo';

/** 画像の代わりに使う、ロゴとカラーの光のビジュアル */
export function BrandVisual() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#dbe8ff] via-white to-[#d7f2e1]">
      <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute -bottom-12 -right-8 h-56 w-56 rounded-full bg-mint/30 blur-3xl" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Logo className="h-[46%] w-[46%] text-ink/85" />
      </div>
    </div>
  );
}
