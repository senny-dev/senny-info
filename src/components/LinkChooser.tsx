import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useI18n } from '@/i18n/LanguageProvider';
import { loadSorachatLinks } from '@/lib/data';
import { pickText } from '@/lib/localize';
import type { SorachatLink } from '@/lib/types';

interface LinkChooserValue {
  open: () => void;
}

const LinkChooserContext = createContext<LinkChooserValue | null>(null);

/** 「sorachat を開く」から利用可能なリンクを選ばせるダイアログ */
export function LinkChooserProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ open }), [open]);

  return (
    <LinkChooserContext.Provider value={value}>
      {children}
      {isOpen && <ChooserDialog onClose={close} />}
    </LinkChooserContext.Provider>
  );
}

export function useLinkChooser(): LinkChooserValue {
  const ctx = useContext(LinkChooserContext);
  if (!ctx) throw new Error('useLinkChooser は LinkChooserProvider の内側で使ってください');
  return ctx;
}

function ChooserDialog({ onClose }: { onClose: () => void }) {
  const { t, lang } = useI18n();
  const [links, setLinks] = useState<SorachatLink[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    loadSorachatLinks()
      .then((all) => {
        if (alive) setLinks(all.filter((link) => link.status === 'available'));
      })
      .catch(() => {
        if (alive) setFailed(true);
      });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      alive = false;
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const selected = links?.find((link) => link.id === selectedId) ?? null;

  const go = () => {
    if (selected) window.open(selected.url, '_blank', 'noopener');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="chooser-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/25 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-strong w-full max-w-md animate-fade-up p-6">
        <h3 id="chooser-title" className="text-xl font-medium text-ink">
          {t('chooserTitle')}
        </h3>
        <p className="mb-4 mt-1.5 text-sm text-ink-soft">{t('chooserDesc')}</p>

        <ul className="max-h-72 space-y-2 overflow-y-auto pr-1">
          {links?.map((link) => {
            const active = link.id === selectedId;
            return (
              <li key={link.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedId(link.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active ? 'border-accent bg-accent-light/60' : 'border-white/80 bg-white/60 hover:border-accent/50 hover:bg-white'
                  }`}
                >
                  <div className="font-medium text-ink">{pickText(link.label, lang)}</div>
                  <div className="mt-0.5 text-sm text-ink-soft">{pickText(link.description, lang)}</div>
                  <div className="mt-1 break-all text-xs text-accent-text">{link.url}</div>
                </button>
              </li>
            );
          })}
        </ul>

        {failed && <p className="mt-3 text-sm text-coral">{t('chooserError')}</p>}
        {links && links.length === 0 && <p className="mt-3 text-sm text-ink-soft">{t('chooserEmpty')}</p>}

        <div className="mt-5 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-white/70"
          >
            {t('chooserCancel')}
          </button>
          <button type="button" disabled={!selected} onClick={go} className="btn-primary">
            {t('chooserGo')}
          </button>
        </div>
      </div>
    </div>
  );
}
