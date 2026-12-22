import { DatePicker, Input, TimePicker } from 'antd';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { AddressSelector } from '@/components/addresses';
import { FormField } from '@/components/checkout/form-field';
import { ChipGroup } from '@/components/global/chip-group';
import {
  FieldRow,
  Muted,
  Panel,
  PanelTitle,
  Stack,
} from '@/components/one-click-booking/shared/styled';
import { QUICK_CITIES } from '@/constants/one-click-booking';
import { parseAmount } from '@/utils/one-click-booking/plan';
import { isPastDay, useDetailsPanel, type DetailsPanelProps } from './helper';

export function DetailsPanel({
  details,
  selectedAddressId,
  onSelectAddress,
  onClearAddress,
  onUpdate,
}: DetailsPanelProps) {
  const { t } = useTranslation();
  const { eventTypeOptions, guestOptions, cityValue } =
    useDetailsPanel(details);

  return (
    <Stack>
      <Panel>
        <PanelTitle>{t('storefront.checkoutEventDetails')}</PanelTitle>
        <ChipGroup
          wrap
          label={t('storefront.checkoutEventType')}
          options={eventTypeOptions}
          value={details.eventType}
          onChange={value => onUpdate('eventType', value)}
        />
        <FieldRow>
          <FormField
            label={t('storefront.checkoutDate')}
            htmlFor="planner-date"
          >
            <DatePicker
              id="planner-date"
              format="DD MMM YYYY"
              placeholder={t('storefront.checkoutDateHint')}
              value={details.eventDate ? dayjs(details.eventDate) : null}
              disabledDate={isPastDay}
              onChange={value =>
                onUpdate('eventDate', value?.format('YYYY-MM-DD') ?? '')
              }
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutTime')}
            optionalLabel={t('storefront.optional')}
            htmlFor="planner-time"
          >
            <TimePicker
              id="planner-time"
              format="h:mm A"
              use12Hours
              minuteStep={15}
              needConfirm={false}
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
          label={t('storefront.checkoutGuestCount')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-guests"
        >
          <ChipGroup
            wrap
            label={t('storefront.checkoutGuestCount')}
            options={guestOptions}
            value={String(details.guestCount ?? '')}
            onChange={value => onUpdate('guestCount', Number(value))}
          />
          <Input
            id="planner-guests"
            type="number"
            min={1}
            max={50000}
            value={details.guestCount ?? ''}
            onChange={event =>
              onUpdate('guestCount', parseAmount(event.target.value, 1))
            }
            placeholder={t('storefront.checkoutGuestHint')}
          />
        </FormField>
      </Panel>

      <Panel>
        <PanelTitle>{t('storefront.checkoutVenueStep')}</PanelTitle>
        <AddressSelector
          compact
          selectedAddressId={selectedAddressId}
          hasTypedAddress={Boolean(details.venueAddress.trim())}
          prefillDefaults={{
            fullName: details.contactName,
            mobileNumber: details.contactPhone,
            city: details.location,
            pincode: details.pincode,
          }}
          onSelectAddress={onSelectAddress}
          onClearAddress={onClearAddress}
        />
        <ChipGroup
          wrap
          label={t('storefront.checkoutCity')}
          options={QUICK_CITIES.map(city => ({
            value: city as string,
            label: city,
          }))}
          value={cityValue}
          onChange={value => onUpdate('location', value)}
        />
        <FieldRow>
          <FormField
            label={t('storefront.checkoutCity')}
            htmlFor="planner-city"
          >
            <Input
              id="planner-city"
              value={details.location}
              onChange={event => onUpdate('location', event.target.value)}
              autoComplete="address-level2"
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutPincode')}
            optionalLabel={t('storefront.optional')}
            htmlFor="planner-pincode"
          >
            <Input
              id="planner-pincode"
              value={details.pincode}
              onChange={event => onUpdate('pincode', event.target.value)}
              inputMode="numeric"
              autoComplete="postal-code"
            />
          </FormField>
        </FieldRow>
        <FormField
          label={t('storefront.checkoutVenue')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-venue"
        >
          <Input
            id="planner-venue"
            value={details.venueAddress}
            onChange={event => onUpdate('venueAddress', event.target.value)}
            placeholder={t('planner.venueHint')}
          />
        </FormField>
      </Panel>

      <Panel>
        <div>
          <PanelTitle>{t('planner.contactTitle')}</PanelTitle>
          <Muted>{t('planner.contactNote')}</Muted>
        </div>
        <FieldRow>
          <FormField
            label={t('storefront.checkoutName')}
            htmlFor="planner-name"
          >
            <Input
              id="planner-name"
              value={details.contactName}
              onChange={event => onUpdate('contactName', event.target.value)}
              autoComplete="name"
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutPhone')}
            htmlFor="planner-phone"
          >
            <Input
              id="planner-phone"
              value={details.contactPhone}
              onChange={event => onUpdate('contactPhone', event.target.value)}
              inputMode="tel"
              autoComplete="tel"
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
            type="email"
            value={details.contactEmail}
            onChange={event => onUpdate('contactEmail', event.target.value)}
            autoComplete="email"
          />
        </FormField>
        <FormField
          label={t('planner.notes')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-requirements"
        >
          <Input.TextArea
            id="planner-requirements"
            rows={3}
            value={details.requirements}
            onChange={event => onUpdate('requirements', event.target.value)}
            placeholder={t('storefront.checkoutNotesHint')}
          />
        </FormField>
      </Panel>
    </Stack>
  );
}
