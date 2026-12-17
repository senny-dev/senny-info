import { useI18n } from '@/i18n/LanguageProvider';
import { Icon } from '@/components/Icon';
import { PageHeader } from '@/components/PageHeader';
import { FeatureCard, StepCard } from '@/components/Cards';
import { Reveal } from '@/components/Reveal';

export function AccountPage() {
  const { t } = useI18n();

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-16 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader
        eyebrow={
          <span className="chip">
            <Icon name="key" className="text-[15px]" />
            {t('acBadge')}
          </span>
        }
        title={t('navAccount')}
        lead={t('acLead')}
        actions={
          <a href="#contact" className="btn-primary">
            {t('acBtnContact')}
            <Icon name="arrow_forward" className="text-[18px]" />
          </a>
        }
      />

      <section className="space-y-6">
        <Reveal>
          <h2 className="h-section">{t('acFeatTitle')}</h2>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          <Reveal>
            <FeatureCard icon="key" tone="blue" title={t('ac1T')}>
              {t('ac1D')}
            </FeatureCard>
          </Reveal>
          <Reveal delay={100}>
            <FeatureCard icon="tune" tone="green" title={t('ac2T')}>
              {t('ac2D')}
            </FeatureCard>
          </Reveal>
          <Reveal delay={200}>
            <FeatureCard icon="manage_accounts" tone="red" title={t('ac3T')}>
              {t('ac3D')}
            </FeatureCard>
          </Reveal>
        </div>
      </section>

      <section className="space-y-6">
        <Reveal>
          <h2 className="h-section">{t('flowTitle')}</h2>
        </Reveal>
        <ol className="grid gap-4 sm:grid-cols-3">
          <StepCard index={1}>{t('flow1')}</StepCard>
          <StepCard index={2}>{t('flow2')}</StepCard>
          <StepCard index={3}>{t('flow3')}</StepCard>
        </ol>
      </section>

      <Reveal>
        <section className="glass-strong space-y-3 p-7 sm:p-9">
          <h2 className="text-xl font-medium text-ink">{t('devTitle')}</h2>
          <p className="text-sm leading-relaxed text-ink-soft sm:text-base">{t('devD')}</p>
          <a href="#contact" className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-accent-text hover:underline">
            {t('devBtn')}
            <Icon name="arrow_forward" className="text-[16px]" />
          </a>
        </section>
      </Reveal>
    </div>
  );
}
