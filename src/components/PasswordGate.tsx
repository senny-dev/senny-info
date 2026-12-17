import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SITE_PASSWORD } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { rememberUnlocked } from '@/lib/auth';
import { AmbientBackground } from './AmbientBackground';
import { Icon } from './Icon';
import { Brand } from './Logo';

interface PasswordGateProps {
  onUnlock: () => void;
}

/** 閲覧用のパスワード画面（クライアント側の簡易ロックです） */
export function PasswordGate({ onUnlock }: PasswordGateProps) {
  const { t } = useI18n();
  const [value, setValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    // Ctrl/Cmd + F で入力欄に移動（ブラウザ検索の代わり）
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (value === SITE_PASSWORD) {
      rememberUnlocked();
      onUnlock();
      return;
    }
    setFailed(true);
    // 同じアニメーションを再生し直す
    const card = cardRef.current;
    if (card) {
      card.classList.remove('animate-shake');
      void card.offsetWidth;
      card.classList.add('animate-shake');
    }
    inputRef.current?.select();
  };

  return (
    <div className="fixed inset-0 z-[100] flex select-none items-center justify-center p-4 sm:p-6">
      <AmbientBackground />

      <div ref={cardRef} className="glass-strong w-full max-w-[420px] space-y-6 p-7 sm:p-9">
        <div className="space-y-3 text-center">
          <div className="mx-auto flex justify-center text-ink">
            <Brand />
          </div>
          <h1 className="text-2xl font-medium tracking-tight text-ink">{t('gateTitle')}</h1>
          <p className="text-sm leading-relaxed text-ink-soft">{t('gateDesc')}</p>
        </div>

        <form onSubmit={submit} className="space-y-4" autoComplete="off">
          <div className="space-y-1.5">
            <div className="relative flex items-center">
              <input
                ref={inputRef}
                id="auth-password-input"
                type={showPassword ? 'text' : 'password'}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value);
                  setFailed(false);
                }}
                placeholder={t('gatePlaceholder')}
                aria-label={t('gatePlaceholder')}
                aria-invalid={failed}
                required
                className={`w-full rounded-2xl border bg-white/80 py-3.5 pl-4 pr-12 text-base text-ink placeholder-ink-mute shadow-sm transition focus:outline-none focus:ring-2 ${
                  failed ? 'border-coral focus:ring-coral/20' : 'border-white focus:border-accent focus:ring-accent/20'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'パスワードを隠す' : 'パスワードを表示'}
                className="absolute right-2.5 rounded-full p-2 text-ink-soft transition hover:bg-white hover:text-ink focus:outline-none"
              >
                <Icon name={showPassword ? 'visibility_off' : 'visibility'} className="block text-[20px]" />
              </button>
            </div>
            {failed && (
              <p className="flex items-center gap-1 px-1 pt-1 text-xs text-coral">
                <Icon name="error" className="text-[15px]" />
                <span>{t('gateError')}</span>
              </p>
            )}
          </div>

          <button type="submit" className="btn-primary w-full">
            <span>{t('gateBtn')}</span>
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        </form>
      </div>
    </div>
  );
}
