import { Checkbox, Form, Input, Radio } from 'antd';
import { useTranslation } from 'react-i18next';
import { StateSelect } from '@/components/global/state-select';
import { useBodyScrollLock } from '@/hooks/use-body-scroll-lock';
import type { CustomerAddress, CustomerAddressPayload } from '@/types';
import {
  MOBILE_PATTERN,
  PINCODE_PATTERN,
  fillStateFromPincode,
  getInitialAddressValues,
  normalizeFormToPayload,
  pincodeFromEvent,
  type AddressFormValues,
} from './helper';
import {
  FooterBtn,
  FooterRow,
  FormTwoColumn,
  StyledAddressModal,
  TypeRadioGroup,
} from './styled';

interface AddressFormModalProps {
  open: boolean;
  address?: CustomerAddress | null;
  saving?: boolean;
  prefillDefaults?: {
    fullName?: string;
    mobileNumber?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  onCancel: () => void;
  onSubmit: (payload: CustomerAddressPayload) => Promise<void>;
}

export function AddressFormModal({
  open,
  address,
  saving = false,
  prefillDefaults,
  onCancel,
  onSubmit,
}: AddressFormModalProps) {
  const { t } = useTranslation();

  useBodyScrollLock(open);

  const handleFinish = async (values: AddressFormValues) => {
    await onSubmit(normalizeFormToPayload(values));
  };

  return (
    <StyledAddressModal
      open={open}
      title={address ? t('customer.editAddress') : t('customer.addNewAddress')}
      onCancel={onCancel}
      footer={null}
      width={560}
      centered
      destroyOnHidden
    >
      <Form<AddressFormValues>
        key={address?.id ?? 'new'}
        initialValues={getInitialAddressValues(address, prefillDefaults)}
        layout="vertical"
        onFinish={handleFinish}
        requiredMark="optional"
      >
        <FormTwoColumn>
          <Form.Item
            name="fullName"
            label={t('customer.addressFullName')}
            rules={[
              {
                required: true,
                whitespace: true,
                message: t('vendor.becomeVendorFullNameRequired'),
              },
            ]}
          >
            <Input
              placeholder={t('customer.addressFullNamePlaceholder')}
              maxLength={150}
            />
          </Form.Item>

          <Form.Item
            name="mobileNumber"
            label={t('customer.addressMobile')}
            rules={[
              {
                required: true,
                message: t('vendor.becomeVendorPhoneRequired'),
              },
              {
                pattern: MOBILE_PATTERN,
                message: t('vendor.becomeVendorPhoneInvalid'),
              },
            ]}
          >
            <Input
              placeholder={t('customer.addressMobilePlaceholder')}
              maxLength={20}
            />
          </Form.Item>
        </FormTwoColumn>

        <Form.Item
          name="houseFlatNo"
          label={t('customer.addressHouseFlat')}
          rules={[
            {
              required: true,
              whitespace: true,
              message: t('customer.addressFieldRequired'),
            },
          ]}
        >
          <Input
            placeholder={t('customer.addressHouseFlatPlaceholder')}
            maxLength={120}
          />
        </Form.Item>

        <Form.Item
          name="streetArea"
          label={t('customer.addressStreet')}
          rules={[
            {
              required: true,
              whitespace: true,
              message: t('customer.addressFieldRequired'),
            },
          ]}
        >
          <Input
            placeholder={t('customer.addressStreetPlaceholder')}
            maxLength={255}
          />
        </Form.Item>

        <Form.Item name="landmark" label={t('customer.addressLandmark')}>
          <Input
            placeholder={t('customer.addressLandmarkPlaceholder')}
            maxLength={255}
          />
        </Form.Item>

        <FormTwoColumn>
          <Form.Item noStyle dependencies={['pincode']}>
            {({ setFieldValue }) => (
              <Form.Item
                name="pincode"
                label={t('customer.addressPincode')}
                getValueFromEvent={pincodeFromEvent}
                rules={[
                  {
                    required: true,
                    pattern: PINCODE_PATTERN,
                    message: t('customer.addressPincodeInvalid'),
                  },
                ]}
              >
                <Input
                  placeholder={t('common.pincodeHint')}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  onChange={event =>
                    fillStateFromPincode(event.target.value, setFieldValue)
                  }
                />
              </Form.Item>
            )}
          </Form.Item>

          <Form.Item
            name="city"
            label={t('common.cityLabel')}
            rules={[
              {
                required: true,
                whitespace: true,
                message: t('customer.addressFieldRequired'),
              },
            ]}
          >
            <Input maxLength={100} autoComplete="address-level2" />
          </Form.Item>
        </FormTwoColumn>

        <FormTwoColumn>
          <Form.Item
            name="state"
            label={t('common.stateLabel')}
            rules={[
              {
                required: true,
                whitespace: true,
                message: t('customer.addressFieldRequired'),
              },
            ]}
          >
            <StateSelect />
          </Form.Item>

          <Form.Item name="addressType" label={t('customer.addressTypeLabel')}>
            <TypeRadioGroup optionType="button">
              <Radio.Button value="HOME">
                {t('customer.addressTypeHome')}
              </Radio.Button>
              <Radio.Button value="WORK">
                {t('customer.addressTypeWork')}
              </Radio.Button>
              <Radio.Button value="OTHER">
                {t('customer.addressTypeOther')}
              </Radio.Button>
            </TypeRadioGroup>
          </Form.Item>
        </FormTwoColumn>

        <Form.Item name="isDefault" valuePropName="checked">
          <Checkbox>{t('customer.addressMakeDefault')}</Checkbox>
        </Form.Item>

        <FooterRow>
          <FooterBtn onClick={onCancel} disabled={saving}>
            {t('common.cancel')}
          </FooterBtn>
          <FooterBtn type="primary" htmlType="submit" loading={saving}>
            {t('common.save')}
          </FooterBtn>
        </FooterRow>
      </Form>
    </StyledAddressModal>
  );
}
