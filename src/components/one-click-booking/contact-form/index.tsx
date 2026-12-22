import { Input, TimePicker } from 'antd';
import dayjs from 'dayjs';
import { AddressSelector } from '@/components/addresses/address-selector';
import { FormField } from '@/components/checkout/form-field';
import {
  FieldRow,
  Muted,
  Panel,
  PanelTitle,
} from '@/components/one-click-booking/shared/styled';
import { useContactForm, type ContactFormProps } from './helper';

/** Who to call and where the event is. Everything else was answered in step 1. */
export function ContactForm({
  details,
  errors,
  selectedAddressId,
  onSelectAddress,
  onClearAddress,
  onUpdate,
}: ContactFormProps) {
  const { t, nameError, phoneError } = useContactForm(errors);

  return (
    <>
      <Panel>
        <div>
          <PanelTitle>{t('planner.contactTitle')}</PanelTitle>
          <Muted>{t('planner.contactNote')}</Muted>
        </div>
        <FieldRow>
          <FormField
            label={t('storefront.checkoutName')}
            htmlFor="planner-name"
            error={nameError}
          >
            <Input
              id="planner-name"
              size="large"
              status={nameError ? 'error' : undefined}
              value={details.contactName}
              onChange={event => onUpdate('contactName', event.target.value)}
              autoComplete="name"
              maxLength={150}
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutPhone')}
            htmlFor="planner-phone"
            error={phoneError}
          >
            <Input
              id="planner-phone"
              size="large"
              status={phoneError ? 'error' : undefined}
              value={details.contactPhone}
              onChange={event => onUpdate('contactPhone', event.target.value)}
              placeholder={t('planner.phoneHint')}
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
            />
          </FormField>
        </FieldRow>
        <FormField
          label={t('planner.email')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-email"
        >
          <Input
            id="planner-email"
            size="large"
            type="email"
            value={details.contactEmail}
            onChange={event => onUpdate('contactEmail', event.target.value)}
            autoComplete="email"
          />
        </FormField>
      </Panel>

      <Panel>
        <div>
          <PanelTitle>{t('planner.venueTitle')}</PanelTitle>
          <Muted>{t('planner.venueNote')}</Muted>
        </div>
        <AddressSelector
          compact
          selectedAddressId={selectedAddressId}
          hasTypedAddress
          prefillDefaults={{
            fullName: details.contactName,
            mobileNumber: details.contactPhone,
            city: details.location,
            pincode: details.pincode,
          }}
          onSelectAddress={onSelectAddress}
          onClearAddress={onClearAddress}
        />
        <FormField
          label={t('storefront.checkoutVenue')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-venue"
        >
          <Input
            id="planner-venue"
            size="large"
            value={details.venueAddress}
            onChange={event => onUpdate('venueAddress', event.target.value)}
            placeholder={t('planner.venueHint')}
            autoComplete="street-address"
            maxLength={300}
          />
        </FormField>
        <FieldRow>
          <FormField
            label={t('storefront.checkoutPincode')}
            optionalLabel={t('storefront.optional')}
            htmlFor="planner-pincode"
          >
            <Input
              id="planner-pincode"
              size="large"
              value={details.pincode}
              onChange={event => onUpdate('pincode', event.target.value)}
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={6}
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutTime')}
            optionalLabel={t('storefront.optional')}
            htmlFor="planner-time"
          >
            <TimePicker
              id="planner-time"
              size="large"
              format="h:mm A"
              use12Hours
              minuteStep={15}
              needConfirm={false}
              inputReadOnly
              placeholder={t('storefront.checkoutTimeHint')}
              value={
                details.eventTime ? dayjs(details.eventTime, 'HH:mm') : null
              }
              onChange={value =>
                onUpdate('eventTime', value?.format('HH:mm') ?? '')
              }
            />
          </FormField>
        </FieldRow>
        <FormField
          label={t('planner.notes')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-requirements"
        >
          <Input.TextArea
            id="planner-requirements"
            rows={3}
            maxLength={2000}
            value={details.requirements}
            onChange={event => onUpdate('requirements', event.target.value)}
            placeholder={t('storefront.checkoutNotesHint')}
          />
        </FormField>
      </Panel>
    </>
  );
}
