import {
  Alert,
  AutoComplete,
  Button,
  Form,
  Input,
  InputNumber,
  Select,
  Steps,
} from 'antd';
import { ApplicationDocuments } from '@/components/vendor/application-documents';
import type { VendorPrivate } from '@/types';
import { useApplicationForm } from './helper';
import {
  AADHAAR_PATTERN,
  GSTIN_PATTERN,
  PAN_PATTERN,
  PHONE_PATTERN,
} from '@/utils/vendor-application/rules';
import {
  Actions,
  Card,
  FieldGrid,
  PanelIntro,
  PanelTitle,
  WideField,
} from './styled';

interface ApplicationFormProps {
  vendor?: VendorPrivate | null;
  onSubmitted: () => Promise<void>;
}

export function ApplicationForm({
  vendor = null,
  onSubmitted,
}: ApplicationFormProps) {
  const app = useApplicationForm(vendor, onSubmitted);
  const { t } = app;

  return (
    <Card>
      <Steps
        current={app.step}
        items={app.stepItems}
        size="small"
        responsive={false}
      />
      {app.error && <Alert type="error" showIcon title={app.error} />}

      <Form
        form={app.form}
        layout="vertical"
        size="large"
        initialValues={app.initialValues}
        onValuesChange={app.persistDraft}
        onFinish={() => void app.next()}
        requiredMark="optional"
        scrollToFirstError={{ block: 'center' }}
      >
        {app.step === 0 && (
          <>
            <PanelTitle>{t('onboarding.businessTitle')}</PanelTitle>
            <PanelIntro>{t('onboarding.businessIntro')}</PanelIntro>
            <FieldGrid>
              <WideField>
                <Form.Item
                  name="business_name"
                  label={t('vendor.becomeVendorBusinessName')}
                  rules={[
                    {
                      required: true,
                      whitespace: true,
                      message: t('vendor.becomeVendorBusinessNameRequired'),
                    },
                    {
                      min: 3,
                      message: t('vendor.becomeVendorBusinessNameMin'),
                    },
                  ]}
                >
                  <Input
                    maxLength={200}
                    autoComplete="organization"
                    placeholder={t(
                      'vendor.becomeVendorBusinessNamePlaceholder',
                    )}
                  />
                </Form.Item>
              </WideField>
              <Form.Item name="state" label={t('vendor.becomeVendorState')}>
                <Select
                  showSearch
                  allowClear
                  options={app.states}
                  placeholder={t('onboarding.statePlaceholder')}
                />
              </Form.Item>
              <Form.Item
                name="city"
                label={t('onboarding.city')}
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: t('onboarding.cityRequired'),
                  },
                  { max: 100, message: t('vendor.becomeVendorCityMax') },
                ]}
              >
                <AutoComplete
                  options={app.cities}
                  showSearch={{
                    filterOption: (input, option) =>
                      String(option?.value ?? '')
                        .toLowerCase()
                        .includes(input.toLowerCase()),
                  }}
                  placeholder={t('vendor.becomeVendorCityPlaceholder')}
                />
              </Form.Item>
              <WideField>
                <Form.Item
                  name="address"
                  label={t('vendor.becomeVendorAddress')}
                >
                  <Input
                    maxLength={500}
                    autoComplete="street-address"
                    placeholder={t('vendor.becomeVendorAddressPlaceholder')}
                  />
                </Form.Item>
              </WideField>
              <WideField>
                <Form.Item
                  name="description"
                  label={t('vendor.becomeVendorAbout')}
                >
                  <Input.TextArea
                    rows={3}
                    maxLength={2000}
                    placeholder={t('onboarding.aboutPlaceholder')}
                  />
                </Form.Item>
              </WideField>
              <Form.Item
                name="experience_years"
                label={t('vendor.becomeVendorExperience')}
              >
                <InputNumber min={0} max={80} precision={0} />
              </Form.Item>
            </FieldGrid>
          </>
        )}

        {app.step === 1 && (
          <>
            <PanelTitle>{t('onboarding.identityTitle')}</PanelTitle>
            <PanelIntro>{t('onboarding.identityIntro')}</PanelIntro>
            <FieldGrid>
              <Form.Item
                name="owner_name"
                label={t('onboarding.ownerName')}
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: t('vendor.becomeVendorFullNameRequired'),
                  },
                ]}
              >
                <Input
                  maxLength={100}
                  autoComplete="name"
                  placeholder={t('vendor.becomeVendorOwnerNamePlaceholder')}
                />
              </Form.Item>
              <Form.Item
                name="mobile_number"
                label={t('vendor.becomeVendorPhone')}
                rules={[
                  {
                    required: true,
                    message: t('vendor.becomeVendorPhoneRequired'),
                  },
                  {
                    pattern: PHONE_PATTERN,
                    message: t('vendor.becomeVendorPhoneInvalid'),
                  },
                ]}
              >
                <Input
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t('vendor.becomeVendorPhonePlaceholder')}
                />
              </Form.Item>
              <Form.Item
                name="aadhaar_number"
                label={t('vendor.becomeVendorAadhaar')}
                extra={
                  app.maskedAadhaar &&
                  t('onboarding.keepCurrent', { value: app.maskedAadhaar })
                }
                rules={[
                  {
                    required: !app.maskedAadhaar,
                    message: t('vendor.becomeVendorAadhaarNumberRequired'),
                  },
                  {
                    pattern: AADHAAR_PATTERN,
                    message: t('vendor.becomeVendorAadhaarInvalid'),
                  },
                ]}
              >
                <Input
                  inputMode="numeric"
                  maxLength={14}
                  autoComplete="off"
                  placeholder={t('vendor.becomeVendorAadhaarPlaceholder')}
                />
              </Form.Item>
              <Form.Item
                name="pan_number"
                label={t('vendor.becomeVendorPan')}
                extra={
                  app.maskedPan &&
                  t('onboarding.keepCurrent', { value: app.maskedPan })
                }
                normalize={(value?: string) => value?.toUpperCase()}
                rules={[
                  {
                    required: !app.maskedPan,
                    message: t('vendor.becomeVendorPanRequired'),
                  },
                  {
                    pattern: PAN_PATTERN,
                    message: t('vendor.becomeVendorPanInvalid'),
                  },
                ]}
              >
                <Input
                  maxLength={10}
                  autoComplete="off"
                  placeholder={t('onboarding.panPlaceholder')}
                />
              </Form.Item>
              <Form.Item
                name="gstin"
                label={t('onboarding.gstin')}
                normalize={(value?: string) => value?.toUpperCase()}
                rules={[
                  {
                    pattern: GSTIN_PATTERN,
                    message: t('vendor.becomeVendorGstinInvalid'),
                  },
                ]}
              >
                <Input
                  maxLength={15}
                  autoComplete="off"
                  placeholder={t('vendor.becomeVendorGstinPlaceholder')}
                />
              </Form.Item>
            </FieldGrid>
          </>
        )}

        {app.step === 2 && (
          <>
            <PanelTitle>{t('onboarding.documentsTitle')}</PanelTitle>
            <PanelIntro>{t('onboarding.documentsIntro')}</PanelIntro>
            <ApplicationDocuments
              documents={app.documents}
              showErrors={app.showDocumentErrors}
            />
          </>
        )}

        <Actions>
          {app.step > 0 && (
            <Button size="large" onClick={app.back} disabled={app.submitting}>
              {t('common.back')}
            </Button>
          )}
          <Button
            type="primary"
            size="large"
            htmlType="submit"
            loading={app.submitting}
          >
            {!app.isLast
              ? t('onboarding.continue')
              : app.documents.failedKinds.length > 0
              ? t('vendor.becomeVendorRetry')
              : app.isEdit
              ? t('onboarding.resubmit')
              : t('onboarding.submit')}
          </Button>
        </Actions>
      </Form>
    </Card>
  );
}
