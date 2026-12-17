import { CONTACT_EMAIL, SORACHAT_USERNAME } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { copyToClipboard } from '@/lib/clipboard';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';
import { useToast } from '@/components/Toast';

const MAIL_SUBJECT = encodeURIComponent('お問い合わせ');

export function ContactPage() {
  const { t } = useI18n();
  const toast = useToast();

  const copy = async (text: string) => {
    const ok = await copyToClipboard(text);
    toast.show(ok ? `${text}${t('copied')}` : t('copyFail'));
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-10 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader eyebrow={t('ctEyebrow')} title={t('ctTitle')} lead={t('ctLead')} />

      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <div className="glass-strong glass-hover flex h-full flex-col justify-between gap-6 p-7">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-light text-accent">
                <Icon name="mail" className="text-[24px]" />
              </div>
              <div className="text-xs font-medium uppercase tracking-wider text-ink-mute">{t('cMailLabel')}</div>
              <div className="select-all break-all text-xl font-medium text-ink">{CONTACT_EMAIL}</div>
              <p className="text-sm leading-relaxed text-ink-soft">{t('cMailDesc')}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href={`mailto:${CONTACT_EMAIL}?subject=${MAIL_SUBJECT}`} className="btn-primary !py-2 text-xs">
                <Icon name="send" className="text-[16px]" />
                {t('cMailBtn')}
              </a>
              <button type="button" onClick={() => copy(CONTACT_EMAIL)} className="btn-glass !py-2 text-xs">
                <Icon name="content_copy" className="text-[16px]" />
                {t('cCopy')}
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="glass-strong glass-hover flex h-full flex-col justify-between gap-6 p-7">
            <div className="space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f4ea] text-mint">
                <Icon name="chat" className="text-[24px]" />
              </div>
              <div className="text-xs font-medium uppercase tracking-wider text-ink-mute">{t('cUserLabel')}</div>
              <div className="select-all text-xl font-medium text-ink">@{SORACHAT_USERNAME}</div>
              <p className="text-sm leading-relaxed text-ink-soft">{t('cUserDesc')}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => copy(SORACHAT_USERNAME)} className="btn-glass !py-2 text-xs">
                <Icon name="content_copy" className="text-[16px]" />
                {t('cCopyUser')}
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal>
        <p className="glass p-5 text-sm leading-relaxed text-ink-soft">{t('cNote')}</p>
      </Reveal>
    </div>
  );
}
