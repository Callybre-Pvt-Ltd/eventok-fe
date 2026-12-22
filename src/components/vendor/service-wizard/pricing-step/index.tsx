import { InputNumber } from 'antd';
import { useTranslation } from 'react-i18next';
import { Field, FieldLabel } from '@/components/ui/form-modal';
import { PriceBreakdown } from '@/components/vendor/price-breakdown';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { WizardStepIntro } from '../step-intro';
import { FieldHint } from '../step-intro/styled';
import { PriceInputWrap } from './styled';

export function PricingStep({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_pricingTitle')}
        lead={t('vendor.wizard_pricingLead')}
      />

      <Field>
        <FieldLabel>{t('vendor.wizard_price')}</FieldLabel>
        <PriceInputWrap>
          <InputNumber
            value={wizard.values.price}
            onChange={price => wizard.update({ price })}
            placeholder="10000"
            size="large"
            min={1}
            precision={0}
            inputMode="numeric"
            prefix="₹"
          />
        </PriceInputWrap>
        <FieldHint>{t('vendor.wizard_priceHint')}</FieldHint>
      </Field>

      {Boolean(wizard.values.price) && (
        <PriceBreakdown
          pricing={wizard.pricing}
          note={t('vendor.wizard_priceNote')}
        />
      )}
    </>
  );
}
