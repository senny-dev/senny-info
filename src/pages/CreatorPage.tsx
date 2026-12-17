import { CONTACT_EMAIL } from '@/config';
import { useI18n } from '@/i18n/LanguageProvider';
import { PageHeader } from '@/components/PageHeader';
import { Reveal } from '@/components/Reveal';

export function CreatorPage() {
  const { t } = useI18n();

  const rows: { label: string; value: string }[] = [
    { label: t('coName'), value: t('coNameV') },
    { label: t('coServices'), value: t('coServicesV') },
    { label: t('coMission'), value: t('coMissionV') },
    { label: t('coContact'), value: CONTACT_EMAIL },
  ];

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-12 px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader eyebrow={t('crEyebrow')} title={t('crTitle')} lead={t('crLead')} />

      <Reveal>
        <dl className="glass divide-y divide-white/70">
          {rows.map((row) => (
            <div key={row.label} className="grid gap-1 px-6 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
              <dt className="text-sm text-ink-mute">{row.label}</dt>
              <dd className="break-all text-base text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

    </div>
  );
}
