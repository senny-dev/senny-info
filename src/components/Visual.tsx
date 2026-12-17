import { Icon } from './Icon';
import { Logo } from './Logo';

const FRAME = 'relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-gradient-to-br from-[#dbe8ff] via-white to-[#d7f2e1]';

function Glows() {
  return (
    <>
      <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute -bottom-12 -right-8 h-56 w-56 rounded-full bg-mint/30 blur-3xl" />
    </>
  );
}

/** 画像の代わりに使う、ロゴのビジュアル */
export function BrandVisual() {
  return (
    <div className={FRAME}>
      <Glows />
      <div className="absolute inset-0 flex items-center justify-center">
        <Logo className="h-[46%] w-[46%] text-ink/85" />
      </div>
    </div>
  );
}

/** sorachat：チャットの吹き出しを重ねたイラスト */
export function SorachatVisual() {
  return (
    <div className={FRAME}>
      <Glows />
      <div className="absolute left-[12%] top-[18%] animate-drift glass flex h-16 w-16 items-center justify-center">
        <Icon name="chat_bubble" className="text-[28px] text-mint" />
      </div>
      <div className="absolute bottom-[16%] right-[12%] animate-drift glass flex h-16 w-16 items-center justify-center [animation-delay:-6s]">
        <Icon name="chat_bubble" className="text-[28px] text-sun" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass-strong flex h-28 w-28 items-center justify-center">
          <Icon name="forum" className="text-[52px] text-accent" />
        </div>
      </div>
    </div>
  );
}

/** 仙人アカウント：人のアイコンと鍵・リンクのイラスト */
export function AccountVisual() {
  return (
    <div className={FRAME}>
      <Glows />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="glass-strong flex h-32 w-32 items-center justify-center">
          <Icon name="account_circle" className="text-[76px] text-mint" />
        </div>
      </div>
      <div className="absolute left-[14%] top-[16%] animate-drift glass flex h-14 w-14 items-center justify-center [animation-delay:-3s]">
        <Icon name="key" className="text-[24px] text-accent" />
      </div>
      <div className="absolute bottom-[14%] right-[14%] animate-drift glass flex h-14 w-14 items-center justify-center [animation-delay:-9s]">
        <Icon name="link" className="text-[24px] text-coral" />
      </div>
    </div>
  );
}
