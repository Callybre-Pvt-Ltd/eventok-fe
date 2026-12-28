import { Alert, Input, InputNumber } from 'antd';
import { Check, PackagePlus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Field,
  FieldLabel,
  FormModal,
  PreviewCard,
  PreviewLabel,
  PreviewRow,
  PreviewValue,
  Section,
  SectionLabel,
  SelectableList,
  SelectableName,
  SelectablePrice,
  SelectableRow,
} from '@/components/ui/form-modal';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import {
  COMMISSION_PERCENT,
  PACKAGE_NAME_LIMIT,
  SERVICE_LIMITS,
} from '@/constants/vendor-services';
import type { ApiPackage, VendorApiService } from '@/services/vendorService';
import { formatPrice } from '@/utils/storefront/pricing';
import { usePackageForm, type PackageFormValues } from './helper';
import { FullWidth } from './styled';

interface PackageFormModalProps {
  open: boolean;
  pkg: ApiPackage | null;
  services: VendorApiService[];
  saving: boolean;
  onClose: () => void;
  onSubmit: (values: PackageFormValues) => void;
}

export function PackageFormModal({
  open,
  pkg,
  services,
  saving,
  onClose,
  onSubmit,
}: PackageFormModalProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const form = usePackageForm(pkg, services);

  return (
    <FormModal
      open={open}
      onClose={onClose}
      icon={PackagePlus}
      title={pkg ? t('vendor.editPackage') : t('vendor.addPackage')}
      subtitle={t('vendor.packageFormLead')}
      primaryLabel={pkg ? t('common.save') : t('vendor.create')}
      onPrimary={() => onSubmit(form.values)}
      primaryDisabled={!form.canSubmit}
      primaryLoading={saving}
      secondaryLabel={t('vendor.cancel')}
    >
      <Section>
        <SectionLabel>{t('vendor.packageDetails')}</SectionLabel>
        <Field>
          <FieldLabel>{t('vendor.packageName')}</FieldLabel>
          <Input
            value={form.name}
            onChange={event => form.setName(event.target.value)}
            placeholder={t('vendor.packageNamePlaceholder')}
            maxLength={PACKAGE_NAME_LIMIT}
            size="large"
          />
        </Field>
        <Field>
          <FieldLabel>{t('vendor.packageDescription')}</FieldLabel>
          <Input.TextArea
            value={form.description}
            onChange={event => form.setDescription(event.target.value)}
            placeholder={t('vendor.packageDescriptionPlaceholder')}
            maxLength={SERVICE_LIMITS.description}
            rows={2}
          />
        </Field>
        <Field>
          <FieldLabel>{t('vendor.packagePrice')}</FieldLabel>
          <FullWidth>
            <InputNumber
              value={form.price}
              onChange={form.setPrice}
              placeholder="25000"
              size="large"
              min={1}
              prefix="₹"
            />
          </FullWidth>
        </Field>
      </Section>

      <Section>
        <SectionLabel>{t('vendor.selectServices')}</SectionLabel>
        <SelectableList>
          {form.selectable.map(service => {
            const checked = form.serviceIds.includes(service.id);
            return (
              <SelectableRow
                key={service.id}
                $palette={palette}
                $checked={checked}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => form.toggleService(service.id)}
                  hidden
                />
                <SelectableName $palette={palette}>
                  {service.title}
                </SelectableName>
                <SelectablePrice>
                  {formatPrice(Number(service.starting_price))}
                </SelectablePrice>
                {checked && <Check size={16} strokeWidth={3} />}
              </SelectableRow>
            );
          })}
        </SelectableList>
      </Section>

      {form.preview && (
        <Section>
          <SectionLabel>{t('vendor.pricingPreview')}</SectionLabel>
          {form.isDearer && (
            <Alert type="warning" showIcon title={t('vendor.packageDearer')} />
          )}
          <PreviewCard $palette={palette}>
            <PreviewRow>
              <PreviewLabel $palette={palette}>
                {t('vendor.individualTotal')}
              </PreviewLabel>
              <PreviewValue>
                {formatPrice(form.preview.individualTotal)}
              </PreviewValue>
            </PreviewRow>
            <PreviewRow>
              <PreviewLabel $palette={palette}>
                {t('vendor.savings')}
              </PreviewLabel>
              <PreviewValue>{formatPrice(form.preview.savings)}</PreviewValue>
            </PreviewRow>
            <PreviewRow>
              <PreviewLabel $palette={palette}>
                {t('vendor.commission', { percent: COMMISSION_PERCENT })}
              </PreviewLabel>
              <PreviewValue>
                {formatPrice(form.preview.commission)}
              </PreviewValue>
            </PreviewRow>
            <PreviewRow>
              <PreviewLabel $palette={palette}>
                {t('vendor.customerPrice')}
              </PreviewLabel>
              <PreviewValue $strong>
                {formatPrice(form.preview.customerPrice)}
              </PreviewValue>
            </PreviewRow>
          </PreviewCard>
        </Section>
      )}
    </FormModal>
  );
}
