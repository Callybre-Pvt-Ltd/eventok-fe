import { useTranslation } from 'react-i18next';
import { ServiceAddons } from '@/components/vendor/service-addons';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { WizardStepIntro } from '../step-intro';

export function AddonsStep({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_addonsTitle')}
        lead={t('vendor.wizard_addonsLead')}
      />
      {wizard.serviceId && <ServiceAddons serviceId={wizard.serviceId} />}
    </>
  );
}
