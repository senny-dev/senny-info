import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, translate, useI18n } from '@/i18n/LanguageProvider';
import type { Lang } from '@/lib/types';
import { useToast } from './Toast';
import { Icon } from './Icon';

interface LanguageMenuProps {
  /** メニューを下に開くか（ヘッダー）、上に開くか（フッター） */
  placement: 'down' | 'up';
}

export function LanguageMenu({ placement }: LanguageMenuProps) {
  const { lang, setLang, t } = useI18n();
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  // メニューの外側クリック・Escape で閉じる
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const choose = (code: Lang, label: string) => {
    setLang(code);
    setOpen(false);
    // 切り替え後の言語で通知する
    toast.show(translate(code, 'langToast', { lang: label }));
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('langMenuTitle')}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/70 px-3 py-1.5 text-sm font-medium text-ink shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
      >
        
        <Icon name="language" className="text-[18px] text-accent" />
        <span className="hidden max-w-[120px] truncate min-[420px]:inline">{current.label}</span>
        <Icon name="expand_more" className={`text-[18px] text-ink-mute transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>

      <div
        role="listbox"
        aria-label={t('langMenuTitle')}
        className={`absolute right-0 z-50 w-64 max-w-[calc(100vw-24px)] rounded-3xl border border-ink/10 bg-white p-2 text-ink shadow-[0_20px_50px_rgba(15,17,21,0.18)] transition duration-200 ${
          placement === 'down' ? 'top-full mt-2 origin-top-right' : 'bottom-full mb-2 origin-bottom-right'
        } ${open ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0'}`}
      >
        <div className="px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-ink-mute">{t('langMenuTitle')}</div>
        <div className="max-h-72 space-y-0.5 overflow-y-auto">
          {LANGUAGES.map((option) => {
            const selected = option.code === lang;
            return (
              <button
                key={option.code}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => choose(option.code, option.label)}
                className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left text-sm transition ${
                  selected ? 'bg-accent-light font-medium text-accent-text' : 'text-ink hover:bg-white/80'
                }`}
              >
                <span className="min-w-0 pr-2">
                  <span className="block truncate">{option.label}</span>
                  <span className={`block truncate text-[11px] ${selected ? 'opacity-80' : 'text-ink-mute'}`}>{option.sub}</span>
                </span>
                <Icon name="check" className={`shrink-0 text-[18px] ${selected ? 'text-accent' : 'opacity-0'}`} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
