import { Button, DatePicker, Modal, TimePicker } from 'antd';
import dayjs from 'dayjs';
import {
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  Palette,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AddressSelector } from '@/components/addresses';
import { EmptyState } from '@/components/global/empty-state';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { addonsSubtotal, formatPrice } from '@/utils/storefront/pricing';
import { useCheckoutPage } from './helper';
import {
  BookingId,
  Card,
  CardTitle,
  Checkbox,
  ColorInlineNote,
  ConfirmActions,
  ConfirmBackBtn,
  ConfirmColorPill,
  ConfirmItemCard,
  ConfirmItemHead,
  ConfirmItemPrice,
  ConfirmItemsStack,
  ConfirmItemTitle,
  ConfirmList,
  ConfirmMetaCard,
  ConfirmMetaMuted,
  ConfirmMetaRow,
  ConfirmRow,
  ConfirmSectionLabel,
  ConfirmSubmitBtn,
  ConfirmTotal,
  ConfirmTotalsCard,
  ErrorBoxList,
  ErrorText,
  Field,
  FieldErrorMsg,
  Form,
  IncludedInlineNote,
  Input,
  Layout,
  LineSummaryGroup,
  Page,
  PayButton,
  PrivacyNote,
  RequiredMark,
  Row,
  ScopeInlineNote,
  SelectedAddressPill,
  Success,
  SuccessLink,
  SuccessText,
  SuccessTitle,
  Summary,
  SummaryLine,
  SummaryStrong,
  SummaryTrustNote,
  TermsRow,
  TextArea,
  Title,
} from './styled';

export default function CheckoutPage() {
  const { t } = useTranslation();
  const checkout = useCheckoutPage();

  if (checkout.bookingId) {
    return (
      <StoreLayout>
        <Page>
          <Success>
            <CheckCircle2 size={44} color="#16a34a" />
            <SuccessTitle>{t('storefront.checkoutSuccessTitle')}</SuccessTitle>
            <SuccessText>{t('storefront.checkoutSuccessCopy')}</SuccessText>
            <BookingId>
              {t('storefront.checkoutBookingId')}: {checkout.bookingId}
            </BookingId>
            <SuccessText>{t('storefront.checkoutPrivacyNote')}</SuccessText>
            <SuccessLink to={ROUTES.CUSTOMER_BOOKINGS}>
              {t('storefront.checkoutViewOrders')}
            </SuccessLink>
          </Success>
        </Page>
      </StoreLayout>
    );
  }

  if (checkout.lines.length === 0) {
    return (
      <StoreLayout>
        <Page>
          <Title>{t('storefront.checkoutTitle')}</Title>
          <EmptyState
            description={t('storefront.cartEmpty')}
            action={
              <Link to={ROUTES.SHOP}>
                <Button type="primary" size="large">
                  {t('storefront.cartEmptyAction')}
                </Button>
              </Link>
            }
          />
        </Page>
      </StoreLayout>
    );
  }

  const missingFieldLabels = Object.values(checkout.fieldErrors).map(key =>
    t(key),
  );

  return (
    <StoreLayout>
      <Page>
        <Title>{t('storefront.checkoutTitle')}</Title>
        <Layout>
          <Form onSubmit={checkout.submit} noValidate>
            <Card>
              <CardTitle>{t('storefront.checkoutEventDetails')}</CardTitle>
              <AddressSelector
                selectedAddressId={checkout.selectedAddressId}
                hasTypedAddress={checkout.hasTypedAddress}
                prefillDefaults={{
                  fullName: checkout.form.name,
                  mobileNumber: checkout.form.phone,
                  city: checkout.form.city,
                  pincode: checkout.form.pincode,
                }}
                onSelectAddress={checkout.selectSavedAddress}
                onClearAddress={checkout.clearSavedAddress}
              />
              <Row>
                <Field>
                  {t('storefront.checkoutEventType')}
                  <Input
                    value={checkout.form.eventType}
                    onChange={event =>
                      checkout.setField('eventType', event.target.value)
                    }
                    placeholder="Wedding, Reception, Birthday..."
                  />
                </Field>
                <Field>
                  {t('storefront.checkoutGuestCount')}
                  <Input
                    value={checkout.form.guestCount}
                    onChange={event =>
                      checkout.setField('guestCount', event.target.value)
                    }
                    placeholder="e.g. 250"
                    inputMode="numeric"
                  />
                </Field>
              </Row>
              <Row>
                <Field
                  $invalid={Boolean(checkout.fieldErrors.eventDate)}
                  data-field-error={Boolean(checkout.fieldErrors.eventDate)}
                >
                  <span>
                    {t('storefront.checkoutDate')}
                    <RequiredMark>*</RequiredMark>
                  </span>
                  <DatePicker
                    size="large"
                    format="DD MMM YYYY"
                    placeholder={t('storefront.checkoutDate')}
                    value={
                      checkout.form.eventDate
                        ? dayjs(checkout.form.eventDate)
                        : null
                    }
                    disabledDate={current =>
                      current && current < dayjs().startOf('day')
                    }
                    onChange={value =>
                      checkout.setField(
                        'eventDate',
                        value ? value.format('YYYY-MM-DD') : '',
                      )
                    }
                  />
                  {checkout.fieldErrors.eventDate && (
                    <FieldErrorMsg>
                      {t(checkout.fieldErrors.eventDate)}
                    </FieldErrorMsg>
                  )}
                </Field>
                <Field>
                  {t('storefront.checkoutEventTimeOptional')}
                  <TimePicker
                    size="large"
                    format="h:mm A"
                    use12Hours
                    minuteStep={5}
                    placeholder={t('storefront.checkoutTime')}
                    value={
                      checkout.form.eventTime
                        ? dayjs(checkout.form.eventTime, 'HH:mm')
                        : null
                    }
                    onChange={value =>
                      checkout.setField(
                        'eventTime',
                        value ? value.format('HH:mm') : '',
                      )
                    }
                  />
                </Field>
              </Row>
              <Field
                $invalid={Boolean(checkout.fieldErrors.venue)}
                data-field-error={Boolean(checkout.fieldErrors.venue)}
              >
                <span>
                  {t('storefront.checkoutVenue')}
                  <RequiredMark>*</RequiredMark>
                </span>
                <Input
                  $invalid={Boolean(checkout.fieldErrors.venue)}
                  value={checkout.form.venue}
                  onChange={event =>
                    checkout.setField('venue', event.target.value)
                  }
                />
                {checkout.fieldErrors.venue && (
                  <FieldErrorMsg>{t(checkout.fieldErrors.venue)}</FieldErrorMsg>
                )}
              </Field>
              <Row>
                <Field
                  $invalid={Boolean(checkout.fieldErrors.city)}
                  data-field-error={Boolean(checkout.fieldErrors.city)}
                >
                  <span>
                    {t('storefront.checkoutCity')}
                    <RequiredMark>*</RequiredMark>
                  </span>
                  <Input
                    $invalid={Boolean(checkout.fieldErrors.city)}
                    value={checkout.form.city}
                    onChange={event =>
                      checkout.setField('city', event.target.value)
                    }
                  />
                  {checkout.fieldErrors.city && (
                    <FieldErrorMsg>
                      {t(checkout.fieldErrors.city)}
                    </FieldErrorMsg>
                  )}
                </Field>
                <Field>
                  {t('storefront.checkoutPincode')}
                  <Input
                    value={checkout.form.pincode}
                    onChange={event =>
                      checkout.setField('pincode', event.target.value)
                    }
                    inputMode="numeric"
                  />
                </Field>
              </Row>
            </Card>

            <Card>
              <CardTitle>{t('storefront.checkoutContact')}</CardTitle>
              <Row>
                <Field
                  $invalid={Boolean(checkout.fieldErrors.name)}
                  data-field-error={Boolean(checkout.fieldErrors.name)}
                >
                  <span>
                    {t('storefront.checkoutName')}
                    <RequiredMark>*</RequiredMark>
                  </span>
                  <Input
                    $invalid={Boolean(checkout.fieldErrors.name)}
                    value={checkout.form.name}
                    onChange={event =>
                      checkout.setField('name', event.target.value)
                    }
                  />
                  {checkout.fieldErrors.name && (
                    <FieldErrorMsg>
                      {t(checkout.fieldErrors.name)}
                    </FieldErrorMsg>
                  )}
                </Field>
                <Field
                  $invalid={Boolean(checkout.fieldErrors.phone)}
                  data-field-error={Boolean(checkout.fieldErrors.phone)}
                >
                  <span>
                    {t('storefront.checkoutPhone')}
                    <RequiredMark>*</RequiredMark>
                  </span>
                  <Input
                    $invalid={Boolean(checkout.fieldErrors.phone)}
                    value={checkout.form.phone}
                    onChange={event =>
                      checkout.setField('phone', event.target.value)
                    }
                    inputMode="tel"
                  />
                  {checkout.fieldErrors.phone && (
                    <FieldErrorMsg>
                      {t(checkout.fieldErrors.phone)}
                    </FieldErrorMsg>
                  )}
                </Field>
              </Row>
              <Field>
                {t('storefront.checkoutEmail')}
                <Input
                  type="email"
                  value={checkout.form.email}
                  onChange={event =>
                    checkout.setField('email', event.target.value)
                  }
                />
              </Field>
              <Field>
                {t('storefront.checkoutNotes')}
                <TextArea
                  value={checkout.form.notes}
                  onChange={event =>
                    checkout.setField('notes', event.target.value)
                  }
                />
              </Field>
              <TermsRow
                $invalid={Boolean(checkout.fieldErrors.agreed)}
                data-field-error={Boolean(checkout.fieldErrors.agreed)}
              >
                <Checkbox
                  type="checkbox"
                  checked={checkout.form.agreed}
                  onChange={event =>
                    checkout.setField('agreed', event.target.checked)
                  }
                />
                <span>
                  {t('storefront.checkoutTerms')}
                  <RequiredMark>*</RequiredMark>
                </span>
              </TermsRow>
              {checkout.fieldErrors.agreed && (
                <FieldErrorMsg>{t(checkout.fieldErrors.agreed)}</FieldErrorMsg>
              )}
            </Card>
          </Form>

          <Summary>
            <SummaryStrong>
              <span>{t('storefront.cartSummary')}</span>
            </SummaryStrong>
            {checkout.selectedAddressObj && (
              <SelectedAddressPill>
                <MapPin size={15} aria-hidden="true" />
                <div>
                  <strong>
                    {t('storefront.checkoutSelectedAddressBadge')}:
                  </strong>{' '}
                  {checkout.selectedAddressObj.fullName} ·{' '}
                  {checkout.selectedAddressObj.city}
                  {checkout.selectedAddressObj.pincode
                    ? ` - ${checkout.selectedAddressObj.pincode}`
                    : ''}
                </div>
              </SelectedAddressPill>
            )}
            {checkout.lines.map(line => (
              <LineSummaryGroup key={line.serviceSlug}>
                <SummaryLine>
                  <span>
                    {line.service.title} × {line.quantity}
                  </span>
                  <span>
                    {formatPrice(
                      line.service.price * line.quantity +
                        addonsSubtotal(line.addons),
                    )}
                  </span>
                </SummaryLine>
                {line.service.whatsIncluded.length > 0 ? (
                  <IncludedInlineNote>
                    <strong>Included (₹0):</strong>{' '}
                    {line.service.whatsIncluded
                      .map(
                        item =>
                          `${item.label}${
                            item.quantity ? ` (${item.quantity})` : ''
                          }`,
                      )
                      .join(' · ')}
                  </IncludedInlineNote>
                ) : (
                  <ScopeInlineNote>
                    Included scope per listing description (₹0 extra)
                  </ScopeInlineNote>
                )}
                {line.addons?.map(addon => (
                  <ScopeInlineNote key={addon.addonId}>
                    + Optional Add-on: {addon.name} × {addon.quantity} (+
                    {formatPrice(addon.unitPrice * addon.quantity)})
                  </ScopeInlineNote>
                ))}
                {line.customization ? (
                  <ColorInlineNote>
                    Colour Preview: {line.customization.combinationName}
                  </ColorInlineNote>
                ) : null}
              </LineSummaryGroup>
            ))}
            <SummaryLine>
              <span>{t('storefront.cartSubtotal')}</span>
              <span>{formatPrice(checkout.totals.subtotal)}</span>
            </SummaryLine>
            <SummaryStrong>
              <span>{t('storefront.cartDueNow')}</span>
              <span>{formatPrice(checkout.totals.dueNow)}</span>
            </SummaryStrong>
            <SummaryLine>
              <span>{t('storefront.cartDueLater')}</span>
              <span>{formatPrice(checkout.totals.dueLater)}</span>
            </SummaryLine>
            {checkout.lines.some(l => Boolean(l.customization)) ? (
              <PrivacyNote>{t('storefront.pdpColorDisclaimer')}</PrivacyNote>
            ) : null}
            <PayButton
              type="button"
              onClick={checkout.submit}
              disabled={checkout.authLoading || checkout.placing}
            >
              {checkout.isSignedIn
                ? t('storefront.checkoutReview')
                : t('storefront.checkoutSignInToBook')}
            </PayButton>
            {checkout.error && missingFieldLabels.length > 0 && (
              <ErrorBoxList role="alert">
                <div>{t('storefront.checkoutMissingFieldsSummary')}</div>
                {missingFieldLabels.map(msg => (
                  <div key={msg}>• {msg}</div>
                ))}
              </ErrorBoxList>
            )}
            {checkout.failureMessage && (
              <ErrorText role="alert">{checkout.failureMessage}</ErrorText>
            )}
            <SummaryTrustNote>
              <ShieldCheck size={15} />
              <span>
                No immediate online charge — vendors confirm availability first,
                and any advance paid later is 100% refundable if declined.
              </span>
            </SummaryTrustNote>
            <PrivacyNote>{t('storefront.checkoutPrivacyNote')}</PrivacyNote>
          </Summary>
        </Layout>

        {checkout.recommendations.length > 0 ? (
          <RecommendationStrip
            title="Quick Add Complementary Services"
            subtitle="Customers ordering similar setups often include these extras"
            items={checkout.recommendations}
            compact
          />
        ) : null}

        <Modal
          open={checkout.confirming}
          title={t('storefront.checkoutConfirmTitle')}
          onCancel={checkout.cancelConfirm}
          footer={null}
          width={560}
          closable={!checkout.placing}
          maskClosable={!checkout.placing}
          centered
        >
          <ConfirmList>
            <ConfirmSectionLabel>
              Selected Services ({checkout.lines.length})
            </ConfirmSectionLabel>
            <ConfirmItemsStack>
              {checkout.lines.map(line => (
                <ConfirmItemCard key={line.serviceSlug}>
                  <ConfirmItemHead>
                    <ConfirmItemTitle>
                      {line.service.title} × {line.quantity}
                    </ConfirmItemTitle>
                    <ConfirmItemPrice>
                      {formatPrice(
                        line.service.price * line.quantity +
                          addonsSubtotal(line.addons),
                      )}
                    </ConfirmItemPrice>
                  </ConfirmItemHead>

                  {line.customization ? (
                    <ConfirmColorPill>
                      <Palette size={12} />
                      {line.customization.combinationName}
                    </ConfirmColorPill>
                  ) : null}

                  {line.service.whatsIncluded.length > 0 ? (
                    <IncludedInlineNote>
                      <Check size={13} />
                      <span>
                        <strong>Included (₹0 extra):</strong>{' '}
                        {line.service.whatsIncluded
                          .map(
                            item =>
                              `${item.label}${
                                item.quantity ? ` (${item.quantity})` : ''
                              }`,
                          )
                          .join(', ')}
                      </span>
                    </IncludedInlineNote>
                  ) : null}

                  {line.addons?.map(addon => (
                    <ScopeInlineNote key={addon.addonId}>
                      + Paid add-on: {addon.name} × {addon.quantity} (+
                      {formatPrice(addon.unitPrice * addon.quantity)})
                    </ScopeInlineNote>
                  ))}
                </ConfirmItemCard>
              ))}
            </ConfirmItemsStack>

            <ConfirmSectionLabel>
              Event &amp; Coordinator Details
            </ConfirmSectionLabel>
            <ConfirmMetaCard>
              <ConfirmMetaRow>
                <Sparkles size={15} />
                <div>
                  <strong>{checkout.form.eventType || 'Wedding'}</strong>
                  {checkout.form.guestCount ? (
                    <ConfirmMetaMuted>
                      {' · '}
                      {checkout.form.guestCount} guests
                    </ConfirmMetaMuted>
                  ) : null}
                </div>
              </ConfirmMetaRow>

              <ConfirmMetaRow>
                <Calendar size={15} />
                <div>
                  <strong>
                    {checkout.form.eventDate
                      ? dayjs(checkout.form.eventDate).format('DD MMM YYYY')
                      : '—'}
                  </strong>
                  {checkout.form.eventTime ? (
                    <ConfirmMetaMuted>
                      {' at '}
                      {dayjs(checkout.form.eventTime, 'HH:mm').format('h:mm A')}
                    </ConfirmMetaMuted>
                  ) : null}
                </div>
              </ConfirmMetaRow>

              <ConfirmMetaRow>
                <MapPin size={15} />
                <div>
                  {checkout.form.venue}
                  {checkout.form.city ? `, ${checkout.form.city}` : ''}
                  {checkout.form.pincode ? ` - ${checkout.form.pincode}` : ''}
                </div>
              </ConfirmMetaRow>

              <ConfirmMetaRow>
                <User size={15} />
                <div>
                  <strong>{checkout.form.name}</strong>
                  <ConfirmMetaMuted> · {checkout.form.phone}</ConfirmMetaMuted>
                </div>
              </ConfirmMetaRow>
            </ConfirmMetaCard>

            <ConfirmTotalsCard>
              <ConfirmRow>
                <span>{t('storefront.cartSubtotal')}</span>
                <span>{formatPrice(checkout.totals.subtotal)}</span>
              </ConfirmRow>
              <ConfirmRow>
                <ConfirmTotal>{t('storefront.cartDueNow')}</ConfirmTotal>
                <ConfirmTotal>
                  {formatPrice(checkout.totals.dueNow)}
                </ConfirmTotal>
              </ConfirmRow>
              <ConfirmRow>
                <span>{t('storefront.cartDueLater')}</span>
                <span>{formatPrice(checkout.totals.dueLater)}</span>
              </ConfirmRow>
            </ConfirmTotalsCard>

            {checkout.failureMessage && (
              <ErrorBoxList role="alert">
                {checkout.failureMessage}
              </ErrorBoxList>
            )}

            <ConfirmActions>
              <ConfirmBackBtn
                type="button"
                onClick={checkout.cancelConfirm}
                disabled={checkout.placing}
              >
                {t('common.back')}
              </ConfirmBackBtn>
              <ConfirmSubmitBtn
                type="button"
                onClick={checkout.confirmOrder}
                disabled={checkout.placing}
              >
                <Check size={16} />
                {checkout.placing
                  ? 'Placing order…'
                  : t('storefront.checkoutConfirmOk')}
              </ConfirmSubmitBtn>
            </ConfirmActions>
          </ConfirmList>
        </Modal>
      </Page>
    </StoreLayout>
  );
}
