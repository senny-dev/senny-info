import { RULES_PATH } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { FeatureCard, StepCard } from '@/components/Cards';
import { Reveal } from '@/components/Reveal';
import { useLinkChooser } from '@/components/LinkChooser';

export function SorachatPage() {
  const { t } = useI18n();
  const { open } = useLinkChooser();

  const stats = [
    { n: 'stat1N', l: 'stat1L' },
    { n: 'stat2N', l: 'stat2L' },
    { n: 'stat3N', l: 'stat3L' },
  ] as const;

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-16 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader
        eyebrow={t('scEyebrow')}
        title="sorachat"
        lead={t('scLead')}
        actions={
          <button type="button" onClick={open} className="btn-primary">
            {t('ctaOpen')}
            <Icon name="arrow_forward" className="text-[18px]" />
          </button>
        }
      />

      <section className="space-y-6">
        <Reveal>
          <h2 className="h-section">{t('scFeatTitle')}</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          <Reveal>
            <FeatureCard icon="shield_person" tone="blue" title={t('feat1T')}>
              {t('feat1D')}
            </FeatureCard>
          </Reveal>
          <Reveal delay={100}>
            <FeatureCard icon="visibility_off" tone="red" title={t('feat2T')}>
              {t('feat2D')}
            </FeatureCard>
          </Reveal>
          <Reveal delay={200}>
            <FeatureCard icon="chat_bubble" tone="green" title={t('feat3T')}>
              {t('feat3D')}
            </FeatureCard>
          </Reveal>
        </div>
      </section>

      <Reveal>
        <section className="glass-strong grid gap-6 p-6 sm:grid-cols-3 sm:p-8">
          {stats.map((s) => (
            <div key={s.n} className="space-y-1 sm:text-center">
              <div className="text-3xl font-medium tracking-tight text-ink">{t(s.n)}</div>
              <div className="text-sm text-ink-soft">{t(s.l)}</div>
            </div>
          ))}
        </section>
      </Reveal>

      <section className="space-y-6">
        <Reveal>
          <h3 className="text-xl font-medium text-ink">{t('howTitle')}</h3>
        </Reveal>
        <ol className="grid gap-4 sm:grid-cols-3">
          <StepCard index={1}>{t('step1')}</StepCard>
          <StepCard index={2}>{t('step2')}</StepCard>
          <StepCard index={3}>{t('step3')}</StepCard>
        </ol>
      </section>

      <Reveal>
        <section className="glass space-y-4 p-6 sm:p-8">
          <h3 className="flex items-center gap-2 text-lg font-medium text-ink">
            <Icon name="gavel" className="text-[22px] text-accent" />
            {t('ruleTitle')}
          </h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink sm:text-base">
            <li>{t('rule1')}</li>
            <li>{t('rule2')}</li>
            <li>{t('rule3')}</li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-2">
            <a href={`${RULES_PATH}#terms`} className="btn-glass !py-2">
              {t('linkTerms')}
            </a>
            <a href={`${RULES_PATH}#overview`} className="btn-glass !py-2">
              {t('linkFaq')}
            </a>
            <a href={`${RULES_PATH}#termsprivacy`} className="btn-glass !py-2">
              {t('linkPrivacy')}
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
