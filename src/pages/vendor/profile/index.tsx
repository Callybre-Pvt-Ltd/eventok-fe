import { Button, Form, Input, InputNumber, Tag } from 'antd';
import { useTranslation } from 'react-i18next';
import { CitySelect } from '@/components/global/city-select';
import { StateSelect } from '@/components/global/state-select';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { VerificationDocuments } from '@/components/vendor/verification-documents';
import {
  AADHAAR_PATTERN,
  GSTIN_PATTERN,
  PAN_PATTERN,
  PHONE_PATTERN,
} from '@/utils/vendor-application/rules';
import { useVendorProfile } from './helper';
import {
  Card,
  Fields,
  PageHeader,
  PageLead,
  PageTitle,
  ProfileStack,
  SaveRow,
  SectionLead,
  SectionTitle,
  WideField,
} from './styled';

const toUpper = (value?: string) => value?.toUpperCase();

export default function VendorProfilePage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const {
    form,
    fillState,
    vendor,
    email,
    initialValues,
    save,
    isLoading,
    refetch,
  } = useVendorProfile();

  if (isLoading) return <LoadingState />;
  if (!vendor) {
    return (
      <ErrorState message={t('vendor.profileLoadError')} onRetry={refetch} />
    );
  }

  return (
    <>
      <PageHeader>
        <div>
          <PageTitle $palette={palette}>{t('vendor.profile')}</PageTitle>
          <PageLead $palette={palette}>{t('vendor.profileLead')}</PageLead>
        </div>
        <Tag color={vendor.status === 'approved' ? 'green' : 'orange'}>
          {t(`onboarding.status_${vendor.status}`)}
        </Tag>
      </PageHeader>

      <ProfileStack>
        <Card $palette={palette}>
          <Form
            form={form}
            layout="vertical"
            size="large"
            initialValues={initialValues}
            onFinish={values => save.mutate(values)}
            scrollToFirstError
          >
            <SectionTitle>{t('onboarding.businessTitle')}</SectionTitle>
            <SectionLead>{t('vendor.businessLead')}</SectionLead>
            <Fields>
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
                  ]}
                >
                  <Input maxLength={200} />
                </Form.Item>
              </WideField>
              <Form.Item name="city" label={t('auth.city')}>
                <CitySelect onChange={(_city, state) => fillState(state)} />
              </Form.Item>
              <Form.Item name="state" label={t('vendor.becomeVendorState')}>
                <StateSelect />
              </Form.Item>
              <WideField>
                <Form.Item
                  name="address"
                  label={t('vendor.becomeVendorAddress')}
                >
                  <Input maxLength={500} />
                </Form.Item>
              </WideField>
              <WideField>
                <Form.Item
                  name="description"
                  label={t('vendor.becomeVendorAbout')}
                >
                  <Input.TextArea rows={3} maxLength={2000} />
                </Form.Item>
              </WideField>
              <Form.Item
                name="experience_years"
                label={t('vendor.becomeVendorExperience')}
              >
                <InputNumber min={0} max={80} precision={0} />
              </Form.Item>
            </Fields>

            <SectionTitle>{t('vendor.contactAndIdentity')}</SectionTitle>
            <SectionLead>{t('onboarding.identityIntro')}</SectionLead>
            <Fields>
              <Form.Item
                name="name"
                label={t('auth.name')}
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: t('vendor.becomeVendorFullNameRequired'),
                  },
                ]}
              >
                <Input maxLength={100} autoComplete="name" />
              </Form.Item>
              <Form.Item label={t('auth.email')}>
                <Input value={email} disabled />
              </Form.Item>
              <Form.Item name="owner_name" label={t('onboarding.ownerName')}>
                <Input maxLength={100} />
              </Form.Item>
              <Form.Item
                name="mobile_number"
                label={t('vendor.becomeVendorPhone')}
                rules={[
                  {
                    pattern: PHONE_PATTERN,
                    message: t('vendor.becomeVendorPhoneInvalid'),
                  },
                ]}
              >
                <Input type="tel" autoComplete="tel" />
              </Form.Item>
              <Form.Item
                name="aadhaar_number"
                label={t('vendor.becomeVendorAadhaar')}
                extra={
                  vendor.maskedAadhaar &&
                  t('onboarding.keepCurrent', { value: vendor.maskedAadhaar })
                }
                rules={[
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
                normalize={toUpper}
                extra={
                  vendor.maskedPan &&
                  t('onboarding.keepCurrent', { value: vendor.maskedPan })
                }
                rules={[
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
                label={t('vendor.becomeVendorGstin')}
                normalize={toUpper}
                rules={[
                  {
                    pattern: GSTIN_PATTERN,
                    message: t('vendor.becomeVendorGstinInvalid'),
                  },
                ]}
              >
                <Input
                  maxLength={15}
                  placeholder={t('vendor.becomeVendorGstinPlaceholder')}
                />
              </Form.Item>
            </Fields>
            <SaveRow>
              <Button type="primary" htmlType="submit" loading={save.isPending}>
                {t('vendor.saveProfile')}
              </Button>
            </SaveRow>
          </Form>
        </Card>

        <Card $palette={palette}>
          <SectionTitle>{t('vendor.verificationDocuments')}</SectionTitle>
          <SectionLead>{t('onboarding.documentsIntro')}</SectionLead>
          <VerificationDocuments vendorId={vendor.id} />
        </Card>
      </ProfileStack>
    </>
  );
}
