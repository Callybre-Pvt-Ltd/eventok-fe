import { Input, Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { Field, FieldLabel } from '@/components/ui/form-modal';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { WizardStepIntro } from '../step-intro';
import { FieldHint } from '../step-intro/styled';
import { toCategoryOptions } from './helper';
import {
  CategoryBlurb,
  CategoryName,
  CategoryOption,
  CharCount,
  FieldFooter,
} from './styled';

export function BasicsStep({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();
  const { values, update } = wizard;

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_basicsTitle')}
        lead={t('vendor.wizard_basicsLead')}
      />

      <Field>
        <FieldLabel>{t('vendor.wizard_category')}</FieldLabel>
        <Select
          size="large"
          showSearch={{ optionFilterProp: 'label' }}
          loading={wizard.categoriesLoading}
          placeholder={t('vendor.wizard_categoryPlaceholder')}
          value={values.categoryId || undefined}
          onChange={categoryId => update({ categoryId })}
          options={toCategoryOptions(wizard.categories)}
          optionRender={({ data }) => (
            <CategoryOption>
              <data.Icon size={16} />
              <div>
                <CategoryName>{data.label}</CategoryName>
                {data.blurb && <CategoryBlurb>{data.blurb}</CategoryBlurb>}
              </div>
            </CategoryOption>
          )}
        />
      </Field>

      <Field>
        <FieldLabel>{t('vendor.wizard_name')}</FieldLabel>
        <Input
          value={values.title}
          onChange={event => update({ title: event.target.value })}
          placeholder={t('vendor.wizard_namePlaceholder')}
          maxLength={SERVICE_LIMITS.title}
          size="large"
        />
        <FieldFooter>
          <FieldHint>{t('vendor.wizard_nameHint')}</FieldHint>
          <CharCount>
            {values.title.length} / {SERVICE_LIMITS.title}
          </CharCount>
        </FieldFooter>
      </Field>

      <Field>
        <FieldLabel>{t('vendor.wizard_description')}</FieldLabel>
        <Input.TextArea
          value={values.description}
          onChange={event => update({ description: event.target.value })}
          placeholder={t('vendor.wizard_descriptionPlaceholder')}
          maxLength={SERVICE_LIMITS.description}
          rows={5}
        />
        <FieldFooter>
          <FieldHint>{t('vendor.wizard_descriptionHint')}</FieldHint>
          <CharCount>
            {values.description.length} / {SERVICE_LIMITS.description}
          </CharCount>
        </FieldFooter>
      </Field>
    </>
  );
}
