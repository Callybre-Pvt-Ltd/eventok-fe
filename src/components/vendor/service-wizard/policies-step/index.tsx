import { useTranslation } from 'react-i18next';
import { FieldLabel } from '@/components/ui/form-modal';
import { ListBuilder } from '@/components/vendor/list-builder';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { cancelWindowOptions } from '@/utils/vendor-services';
import { WizardStepIntro } from '../step-intro';
import {
  PolicySection,
  PolicySubhead,
  PolicyWindowSelector,
  WindowOptionBtn,
} from './styled';

export function PoliciesStep({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();
  const { values, update } = wizard;

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_policiesTitle')}
        lead={t('vendor.wizard_policiesLead')}
      />

      <PolicySection>
        <PolicySubhead>{t('vendor.wizard_goodToKnow')}</PolicySubhead>
        <ListBuilder
          label={t('vendor.wizard_venueNeeds')}
          hint={t('vendor.wizard_venueNeedsHint')}
          placeholder={t('vendor.wizard_venueNeedsPlaceholder')}
          emptyText={t('vendor.wizard_venueNeedsEmpty')}
          items={values.goodToKnow}
          onChange={goodToKnow => update({ goodToKnow })}
        />
      </PolicySection>

      <PolicySection>
        <PolicySubhead>{t('vendor.wizard_cancellation')}</PolicySubhead>
        <div>
          <FieldLabel>{t('vendor.wizard_freeWindow')}</FieldLabel>
          <PolicyWindowSelector>
            {cancelWindowOptions(values.cancelWindow).map(option => (
              <WindowOptionBtn
                key={option}
                type="button"
                aria-pressed={values.cancelWindow === option}
                $selected={values.cancelWindow === option}
                onClick={() => update({ cancelWindow: option })}
              >
                {t('vendor.wizard_windowOption', { window: option })}
              </WindowOptionBtn>
            ))}
          </PolicyWindowSelector>
        </div>
        <ListBuilder
          label={t('vendor.wizard_extraTerms')}
          hint={t('vendor.wizard_extraTermsHint')}
          placeholder={t('vendor.wizard_extraTermsPlaceholder')}
          emptyText={t('vendor.wizard_extraTermsEmpty')}
          items={values.extraTerms}
          maxItems={SERVICE_LIMITS.listItems - 1}
          onChange={extraTerms => update({ extraTerms })}
        />
      </PolicySection>
    </>
  );
}
