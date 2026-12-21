import dayjs from 'dayjs';
import { Button, Tag, message } from 'antd';
import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { paymentService } from '@/services';
import { normalizeAddressSnapshot } from '@/services/addressService';
import {
  bookingLabelKey,
  bookingTone,
  isContactVisible,
  type BookingTone,
} from '@/utils/booking-status';
import { formatPrice } from '@/utils/storefront/pricing';
import { useCustomerBookings } from './helper';
import {
  AddressSnapshotBox,
  BookingHead,
  ConfirmedBanner,
  ConfirmedBannerBody,
  ConfirmedBannerText,
  ConfirmedBannerTitle,
  ConsolidatedRef,
  ConsolidatedSection,
  FullPayButton,
  ItemMeta,
  ItemTitle,
  List,
  ListItem,
  ModeLabel,
  PageTitle,
  PricingMetaBar,
  RefHeaderRow,
  SectionHeader,
  SectionHeading,
  SpacedVendorCard,
  StatusBadge,
  StatusNote,
  StatusTagsCluster,
  SubItemCard,
  SubItemMeta,
  SubItemRow,
  SubItemsStack,
  SubItemTitle,
  TightPayRow,
  VendorCard,
  VendorLabel,
  VendorName,
  VendorPhone,
} from './styled';

function mapConsolidatedTone(overallStatus: string): BookingTone {
  switch (overallStatus) {
    case 'CONFIRMED':
    case 'COMPLETED':
      return 'positive';
    case 'PARTIALLY_CONFIRMED':
      return 'active';
    case 'CANCELLED':
    case 'ATTENTION_REQUIRED':
      return 'negative';
    default:
      return 'pending';
  }
}

function mapConsolidatedLabel(overallStatus: string): string {
  switch (overallStatus) {
    case 'CONFIRMED':
      return 'All Vendors Confirmed';
    case 'PARTIALLY_CONFIRMED':
      return 'Partially Confirmed';
    case 'PAYMENT_PENDING':
      return 'Payment Pending';
    case 'COMPLETED':
      return 'Completed';
    case 'ATTENTION_REQUIRED':
      return 'Needs Attention';
    case 'CANCELLED':
      return 'Cancelled';
    default:
      return 'Awaiting Vendor Confirmation';
  }
}

function mapRawItemStatusTone(rawStatus: string): BookingTone {
  switch (rawStatus) {
    case 'CONFIRMED':
    case 'COMPLETED':
      return 'positive';
    case 'IN_PROGRESS':
      return 'active';
    case 'REJECTED':
    case 'CANCELLED':
      return 'negative';
    default:
      return 'pending';
  }
}

function getPaymentTagInfo(
  paymentStatus: string | null | undefined,
  t: (k: string) => string,
): { label: string; color: string } | null {
  switch ((paymentStatus ?? '').toUpperCase()) {
    case 'SUCCESS':
      return { label: t('customer.paymentStatusPaid'), color: 'green' };
    case 'PENDING':
    case 'PROCESSING':
      return { label: t('customer.paymentStatusPending'), color: 'orange' };
    case 'REFUNDED':
      return { label: t('customer.paymentStatusRefunded'), color: 'purple' };
    case 'FAILED':
    case 'CANCELLED':
      return { label: t('customer.paymentStatusFailed'), color: 'red' };
    default:
      return null;
  }
}

export default function CustomerBookingsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { session } = useAuth();
  const {
    consolidatedBookings,
    bookings,
    vendorContacts,
    isLoading,
    error,
    refetch,
  } = useCustomerBookings();
  const [searchParams, setSearchParams] = useSearchParams();
  const confirmedRef = searchParams.get('confirmed');
  const [payingId, setPayingId] = useState<string | null>(null);

  const dismissConfirmed = () => {
    const next = new URLSearchParams(searchParams);
    next.delete('confirmed');
    setSearchParams(next, { replace: true });
  };

  if (isLoading) return <LoadingState />;
  if (error) {
    return (
      <ErrorState
        message={t('customer.bookingsLoadError')}
        onRetry={() => refetch()}
      />
    );
  }

  const pay = async (bookingId: string) => {
    setPayingId(bookingId);
    const res = await paymentService.openCheckout({
      bookingId,
      name: session?.user.name,
      email: session?.user.email,
      onSuccess: () => {
        message.success('Payment submitted. Status updates after webhook.');
        refetch();
      },
    });
    setPayingId(null);
    if (res.error) {
      message.error(res.error);
      return;
    }
    if (res.data && !res.data.configured) {
      message.warning(res.data.message ?? 'Payments not configured');
    }
  };

  const hasNothing = consolidatedBookings.length === 0 && bookings.length === 0;

  return (
    <>
      <PageTitle $palette={palette}>{t('customer.bookings')}</PageTitle>

      {confirmedRef && (
        <ConfirmedBanner role="status">
          <ConfirmedBannerBody>
            <CheckCircle2 size={22} aria-hidden="true" />
            <div>
              <ConfirmedBannerTitle>
                {t('customer.bookingConfirmedBannerTitle')}
              </ConfirmedBannerTitle>
              <ConfirmedBannerText>
                {t('customer.bookingConfirmedBannerCopy', {
                  ref: confirmedRef,
                })}
              </ConfirmedBannerText>
            </div>
          </ConfirmedBannerBody>
          <Button type="default" onClick={dismissConfirmed}>
            {t('customer.dismissBanner')}
          </Button>
        </ConfirmedBanner>
      )}

      {hasNothing ? (
        <EmptyState
          description={t('customer.noBookings')}
          action={
            <Link to={ROUTES.ONE_CLICK_BOOKING}>
              <Button type="primary">{t('customer.oneClickTitle')}</Button>
            </Link>
          }
        />
      ) : (
        <>
          {consolidatedBookings.length > 0 && (
            <ConsolidatedSection>
              <SectionHeader>
                <SectionHeading>
                  {t('customer.consolidatedRequests')}
                </SectionHeading>
                <Link to={ROUTES.ONE_CLICK_BOOKING}>
                  <Button type="default">Plan Another Event</Button>
                </Link>
              </SectionHeader>

              <List>
                {consolidatedBookings.map(group => {
                  const snap = normalizeAddressSnapshot(group.address_snapshot);
                  const displayAddress =
                    snap?.formattedAddress ||
                    [group.venue_address, group.location, group.pincode]
                      .filter(Boolean)
                      .join(', ');

                  return (
                    <ListItem $palette={palette} key={group.id}>
                      <BookingHead>
                        <div>
                          <RefHeaderRow>
                            <ConsolidatedRef>
                              {group.reference_code}
                            </ConsolidatedRef>
                            <ModeLabel>
                              {group.source_mode === 'smart_package'
                                ? group.smart_package_name ||
                                  'Quick Smart Package'
                                : 'Customize Event'}
                            </ModeLabel>
                          </RefHeaderRow>
                          <ItemTitle $palette={palette}>
                            {group.event_type} · {group.location}
                          </ItemTitle>
                        </div>

                        <StatusBadge
                          $tone={mapConsolidatedTone(group.overall_status)}
                        >
                          {mapConsolidatedLabel(group.overall_status)} (
                          {group.confirmed_count}/{group.total_items})
                        </StatusBadge>
                      </BookingHead>

                      <ItemMeta $palette={palette}>
                        {t('customer.bookedOn')}:{' '}
                        {dayjs(group.created_at).format('DD MMM YYYY')} ·{' '}
                        {t('customer.eventDate')}:{' '}
                        <strong>
                          {dayjs(group.event_date).format('DD MMM YYYY')}
                        </strong>
                        {group.event_time ? ` · ${group.event_time}` : ''}
                        {group.guest_count
                          ? ` · ${group.guest_count} guests`
                          : ''}
                      </ItemMeta>

                      {displayAddress && (
                        <AddressSnapshotBox>
                          <strong>{t('customer.venueAddressLabel')}:</strong>{' '}
                          {displayAddress}
                          {snap?.fullName || snap?.mobileNumber ? (
                            <div>
                              {[snap?.fullName, snap?.mobileNumber]
                                .filter(Boolean)
                                .join(' · ')}
                            </div>
                          ) : null}
                        </AddressSnapshotBox>
                      )}

                      <PricingMetaBar>
                        <span>
                          {t('customer.bookingPricingLabel')}:{' '}
                          <strong>
                            {formatPrice(Number(group.total_amount) || 0)}
                          </strong>
                        </span>
                        <span>
                          {t('customer.advanceDueLabel')}:{' '}
                          <strong>
                            {formatPrice(Number(group.advance_amount) || 0)}
                          </strong>
                        </span>
                      </PricingMetaBar>

                      {group.requirements && (
                        <StatusNote>
                          {t('customer.notes')}: {group.requirements}
                        </StatusNote>
                      )}

                      <SubItemsStack>
                        {group.items.map(item => {
                          const itemPay = getPaymentTagInfo(
                            item.payment_status,
                            t,
                          );
                          return (
                            <SubItemCard key={item.booking_id}>
                              <SubItemRow>
                                <div>
                                  <SubItemTitle>{item.item_title}</SubItemTitle>
                                  <SubItemMeta>
                                    {item.category_name || 'Event Service'} ·{' '}
                                    {formatPrice(
                                      Number(item.total_amount) || 0,
                                    )}
                                  </SubItemMeta>
                                </div>

                                <StatusTagsCluster>
                                  {itemPay && (
                                    <Tag color={itemPay.color}>
                                      {itemPay.label}
                                    </Tag>
                                  )}
                                  <StatusBadge
                                    $tone={mapRawItemStatusTone(item.status)}
                                  >
                                    {item.availability_label}
                                  </StatusBadge>
                                </StatusTagsCluster>
                              </SubItemRow>

                              {item.counterparty_name && (
                                <SpacedVendorCard>
                                  <VendorLabel>
                                    {t('customer.bookingVendor')}
                                  </VendorLabel>
                                  <VendorName>
                                    {item.counterparty_name}
                                  </VendorName>
                                  {item.counterparty_phone && (
                                    <VendorPhone
                                      href={`tel:${item.counterparty_phone}`}
                                    >
                                      {item.counterparty_phone}
                                    </VendorPhone>
                                  )}
                                </SpacedVendorCard>
                              )}

                              {item.status === 'PENDING_PAYMENT' && (
                                <TightPayRow>
                                  <Button
                                    type="primary"
                                    loading={payingId === item.booking_id}
                                    onClick={() => pay(item.booking_id)}
                                  >
                                    {t('customer.bookingPayNow')}
                                  </Button>
                                </TightPayRow>
                              )}
                            </SubItemCard>
                          );
                        })}
                      </SubItemsStack>
                    </ListItem>
                  );
                })}
              </List>
            </ConsolidatedSection>
          )}

          {bookings.length > 0 && (
            <>
              {consolidatedBookings.length > 0 && (
                <SectionHeader>
                  <SectionHeading>Individual Service Bookings</SectionHeading>
                </SectionHeader>
              )}
              <List>
                {bookings.map(booking => {
                  const contact = vendorContacts.get(booking.id);
                  const payTag = getPaymentTagInfo(booking.paymentStatus, t);
                  const addrLine =
                    booking.addressSnapshot?.formattedAddress ||
                    booking.eventLocation ||
                    booking.city;

                  return (
                    <ListItem $palette={palette} key={booking.id}>
                      <BookingHead>
                        <ItemTitle $palette={palette}>
                          {booking.serviceName || booking.eventType}
                        </ItemTitle>
                        <StatusTagsCluster>
                          {payTag && (
                            <Tag color={payTag.color}>{payTag.label}</Tag>
                          )}
                          <StatusBadge $tone={bookingTone(booking.status)}>
                            {t(bookingLabelKey(booking.status))}
                          </StatusBadge>
                        </StatusTagsCluster>
                      </BookingHead>

                      <ItemMeta $palette={palette}>
                        {booking.serviceCategory
                          ? `${booking.serviceCategory} · `
                          : ''}
                        {t('customer.bookedOn')}:{' '}
                        {dayjs(booking.createdAt).format('DD MMM YYYY')} ·{' '}
                        {t('customer.eventDate')}:{' '}
                        <strong>
                          {dayjs(booking.eventDate).format('DD MMM YYYY')}
                        </strong>
                        {booking.eventTime ? ` · ${booking.eventTime}` : ''}
                      </ItemMeta>

                      {addrLine && (
                        <AddressSnapshotBox>
                          <strong>{t('customer.venueAddressLabel')}:</strong>{' '}
                          {addrLine}
                          {booking.addressSnapshot?.fullName ||
                          booking.addressSnapshot?.mobileNumber ? (
                            <div>
                              {[
                                booking.addressSnapshot.fullName,
                                booking.addressSnapshot.mobileNumber,
                              ]
                                .filter(Boolean)
                                .join(' · ')}
                            </div>
                          ) : null}
                        </AddressSnapshotBox>
                      )}

                      {booking.totalAmount !== undefined && (
                        <PricingMetaBar>
                          <span>
                            {t('customer.bookingPricingLabel')}:{' '}
                            <strong>
                              {formatPrice(Number(booking.totalAmount) || 0)}
                            </strong>
                          </span>
                          {booking.advanceAmount ? (
                            <span>
                              {t('customer.advanceDueLabel')}:{' '}
                              <strong>
                                {formatPrice(
                                  Number(booking.advanceAmount) || 0,
                                )}
                              </strong>
                            </span>
                          ) : null}
                        </PricingMetaBar>
                      )}

                      <StatusNote>
                        {t(`${bookingLabelKey(booking.status)}Note`)}
                      </StatusNote>

                      {isContactVisible(booking.status) && (
                        <VendorCard>
                          <VendorLabel>
                            {t('customer.bookingVendor')}
                          </VendorLabel>
                          <VendorName>
                            {contact?.name ??
                              booking.vendorName ??
                              t('customer.bookingVendorLoading')}
                          </VendorName>
                          {contact?.mobileNumber ? (
                            <VendorPhone href={`tel:${contact.mobileNumber}`}>
                              {contact.mobileNumber}
                            </VendorPhone>
                          ) : (
                            contact && (
                              <StatusNote>
                                {t('customer.bookingVendorNoPhone')}
                              </StatusNote>
                            )
                          )}
                        </VendorCard>
                      )}

                      {booking.status === 'payment_pending' && (
                        <FullPayButton>
                          <Button
                            type="primary"
                            loading={payingId === booking.id}
                            onClick={() => pay(booking.id)}
                          >
                            {t('customer.bookingPayNow')}
                          </Button>
                        </FullPayButton>
                      )}
                    </ListItem>
                  );
                })}
              </List>
            </>
          )}
        </>
      )}
    </>
  );
}
