import { useI18n } from '@/i18n/LanguageProvider';
import { PageHeader } from '@/components/PageHeader';

export function PersolPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-12">
      <PageHeader eyebrow="product" title="persol" lead={t('persolLead')} />
    </div>
  );
}
