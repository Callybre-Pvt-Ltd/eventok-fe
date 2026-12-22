import { Checkbox, DatePicker, Input, Select, TimePicker } from 'antd';
import dayjs from 'dayjs';
import { ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AddressSelector } from '@/components/addresses';
import { FormField } from '@/components/checkout/form-field';
import { CitySelect } from '@/components/global/city-select';
import { OrderSummary } from '@/components/checkout/order-summary';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { isPastDay, NOTES_LIMIT, useCheckoutPage } from './helper';
import {
  EmptyLink,
  Form,
  FormCard,
  Layout,
  Page,
  Row,
  StepHead,
  StepNumber,
  StepTitle,
  TermsError,
  TermsRow,
  Title,
} from './styled';

export default function CheckoutPage() {
  const { t } = useTranslation();
  const checkout = useCheckoutPage();
  const { form, setField, fieldErrors } = checkout;
  const errorText = (key?: string) => (key ? t(key) : undefined);
  const statusOf = (key?: string) => (key ? ('error' as const) : undefined);

  if (checkout.isLoading || checkout.placed) {
    return (
      <StoreLayout>
        <Page>
          <LoadingState />
        </Page>
      </StoreLayout>
    );
  }

  if (checkout.isError || checkout.lines.length === 0) {
    return (
      <StoreLayout>
        <Page>
          {checkout.isError ? (
            <ErrorState
              message={t('storefront.catalogFailed')}
              onRetry={checkout.retry}
            />
          ) : (
            <EmptyState
              icon={ShoppingBag}
              title={t('storefront.cartEmpty')}
              action={
                <EmptyLink to={ROUTES.SHOP}>
                  {t('storefront.cartEmptyAction')}
                </EmptyLink>
              }
            />
          )}
        </Page>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
      <Page>
        <Title>{t('storefront.checkoutTitle')}</Title>
        <Layout>
          <Form onSubmit={checkout.submit} noValidate>
            <FormCard>
              <StepHead>
                <StepNumber>1</StepNumber>
                <StepTitle>{t('storefront.checkoutEventDetails')}</StepTitle>
              </StepHead>
              <Row>
                <FormField
                  label={t('storefront.checkoutEventType')}
                  htmlFor="checkout-event-type"
                >
                  <Select
                    id="checkout-event-type"
                    value={checkout.eventType}
                    onChange={value => setField('eventType', value)}
                    options={checkout.eventTypeOptions}
                  />
                </FormField>
                <FormField
                  label={t('storefront.checkoutGuestCount')}
                  optionalLabel={t('storefront.optional')}
                  htmlFor="checkout-guests"
                >
                  <Input
                    id="checkout-guests"
                    value={form.guestCount}
                    onChange={event =>
                      setField(
                        'guestCount',
                        event.target.value.replace(/\D/g, ''),
                      )
                    }
                    placeholder={t('storefront.checkoutGuestHint')}
                    inputMode="numeric"
                    maxLength={6}
                  />
                </FormField>
              </Row>
              <Row>
                <FormField
                  label={t('storefront.checkoutDate')}
                  htmlFor="checkout-date"
                  error={errorText(fieldErrors.eventDate)}
                >
                  <DatePicker
                    id="checkout-date"
                    format="DD MMM YYYY"
                    status={statusOf(fieldErrors.eventDate)}
                    placeholder={t('storefront.checkoutDateHint')}
                    value={form.eventDate ? dayjs(form.eventDate) : null}
                    disabledDate={isPastDay}
                    onChange={value =>
                      setField('eventDate', value?.format('YYYY-MM-DD') ?? '')
                    }
                  />
                </FormField>
                <FormField
                  label={t('storefront.checkoutTime')}
                  optionalLabel={t('storefront.optional')}
                  htmlFor="checkout-time"
                >
                  <TimePicker
                    id="checkout-time"
                    format="h:mm A"
                    use12Hours
                    minuteStep={15}
                    needConfirm={false}
                    placeholder={t('storefront.checkoutTimeHint')}
                    value={
                      form.eventTime ? dayjs(form.eventTime, 'HH:mm') : null
                    }
                    onChange={value =>
                      setField('eventTime', value?.format('HH:mm') ?? '')
                    }
                  />
                </FormField>
              </Row>
            </FormCard>

            <FormCard>
              <StepHead>
                <StepNumber>2</StepNumber>
                <StepTitle>{t('storefront.checkoutVenueStep')}</StepTitle>
              </StepHead>
              <AddressSelector
                compact
                selectedAddressId={checkout.selectedAddressId}
                hasTypedAddress={checkout.hasTypedAddress}
                prefillDefaults={{
                  fullName: form.name,
                  mobileNumber: form.phone,
                  city: form.city,
                  pincode: form.pincode,
                }}
                onSelectAddress={checkout.selectSavedAddress}
                onClearAddress={checkout.clearSavedAddress}
              />
              <FormField
                label={t('storefront.checkoutVenue')}
                htmlFor="checkout-venue"
                error={errorText(fieldErrors.venue)}
              >
                <Input
                  id="checkout-venue"
                  status={statusOf(fieldErrors.venue)}
                  value={form.venue}
                  onChange={event => setField('venue', event.target.value)}
                  autoComplete="street-address"
                />
              </FormField>
              <Row>
                <FormField
                  label={t('storefront.checkoutCity')}
                  htmlFor="checkout-city"
                  error={errorText(fieldErrors.city)}
                >
                  <CitySelect
                    id="checkout-city"
                    status={statusOf(fieldErrors.city)}
                    value={form.city}
                    onChange={city => setField('city', city)}
                  />
                </FormField>
                <FormField
                  label={t('storefront.checkoutPincode')}
                  optionalLabel={t('storefront.optional')}
                  htmlFor="checkout-pincode"
                >
                  <Input
                    id="checkout-pincode"
                    value={form.pincode}
                    onChange={event => setField('pincode', event.target.value)}
                    inputMode="numeric"
                    autoComplete="postal-code"
                  />
                </FormField>
              </Row>
            </FormCard>

            <FormCard>
              <StepHead>
                <StepNumber>3</StepNumber>
                <StepTitle>{t('storefront.checkoutContact')}</StepTitle>
              </StepHead>
              <Row>
                <FormField
                  label={t('storefront.checkoutName')}
                  htmlFor="checkout-name"
                  error={errorText(fieldErrors.name)}
                >
                  <Input
                    id="checkout-name"
                    status={statusOf(fieldErrors.name)}
                    value={form.name}
                    onChange={event => setField('name', event.target.value)}
                    autoComplete="name"
                  />
                </FormField>
                <FormField
                  label={t('storefront.checkoutPhone')}
                  htmlFor="checkout-phone"
                  error={errorText(fieldErrors.phone)}
                >
                  <Input
                    id="checkout-phone"
                    status={statusOf(fieldErrors.phone)}
                    value={form.phone}
                    onChange={event => setField('phone', event.target.value)}
                    inputMode="tel"
                    autoComplete="tel"
                  />
                </FormField>
              </Row>
              <FormField
                label={t('storefront.checkoutNotes')}
                optionalLabel={t('storefront.optional')}
                htmlFor="checkout-notes"
              >
                <Input.TextArea
                  id="checkout-notes"
                  value={form.notes}
                  onChange={event => setField('notes', event.target.value)}
                  placeholder={t('storefront.checkoutNotesHint')}
                  maxLength={NOTES_LIMIT}
                  rows={3}
                />
              </FormField>
              <TermsRow data-field-error={Boolean(fieldErrors.agreed)}>
                <Checkbox
                  checked={form.agreed}
                  onChange={event => setField('agreed', event.target.checked)}
                >
                  {t('storefront.checkoutTerms')}
                </Checkbox>
                {fieldErrors.agreed && (
                  <TermsError role="alert">{t(fieldErrors.agreed)}</TermsError>
                )}
              </TermsRow>
            </FormCard>
          </Form>

          <OrderSummary
            lines={checkout.lines}
            totals={checkout.totals}
            failure={checkout.failureMessage}
            submitting={checkout.placing}
            isSignedIn={checkout.isSignedIn}
            onSubmit={checkout.submit}
          />
        </Layout>
      </Page>
    </StoreLayout>
  );
}
