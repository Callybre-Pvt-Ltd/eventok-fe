import dayjs from 'dayjs';
import { Tag } from 'antd';
import { useTranslation } from 'react-i18next';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { Booking } from '@/types';
import { bookingTone, isContactVisible } from '@/utils/booking-status';
import { isPlacedBooking } from '@/utils/customer-bookings';
import { formatPrice } from '@/utils/storefront/pricing';
import { BookingActions } from '../booking-actions';
import { describeBooking } from './helper';
import {
  AddressSnapshotBox,
  BookingHead,
  ItemMeta,
  ItemTitle,
  ListItem,
  PricingMetaBar,
  StatusBadge,
  StatusNote,
  StatusTagsCluster,
  VendorCard,
  VendorLabel,
  VendorName,
  VendorPhone,
} from './styled';
import { formatEventTime } from '@/utils/event-time';

interface BookingCardProps {
  booking: Booking;
}

export function BookingCard({ booking }: BookingCardProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const view = describeBooking(booking);

  return (
    <ListItem $palette={palette}>
      <BookingHead>
        <ItemTitle $palette={palette}>
          {booking.serviceName || booking.eventType}
        </ItemTitle>
        <StatusTagsCluster>
          {view.paymentTag && (
            <Tag color={view.paymentTag.color}>
              {t(view.paymentTag.labelKey)}
            </Tag>
          )}
          <StatusBadge $tone={bookingTone(booking.status)}>
            {t(view.labelKey)}
          </StatusBadge>
        </StatusTagsCluster>
      </BookingHead>

      <ItemMeta $palette={palette}>
        {booking.serviceCategory ? `${booking.serviceCategory} · ` : ''}
        {t('customer.bookedOn')}:{' '}
        {dayjs(booking.createdAt).format('DD MMM YYYY')} ·{' '}
        {t('customer.eventDate')}:{' '}
        <strong>{dayjs(booking.eventDate).format('DD MMM YYYY')}</strong>
        {booking.eventTime ? ` · ${formatEventTime(booking.eventTime)}` : ''}
      </ItemMeta>

      {view.addressLine && (
        <AddressSnapshotBox>
          <strong>{t('customer.venueAddressLabel')}:</strong> {view.addressLine}
          {view.contactLine && <div>{view.contactLine}</div>}
        </AddressSnapshotBox>
      )}

      {booking.totalAmount !== undefined && (
        <PricingMetaBar>
          <span>
            {t('customer.bookingPricingLabel')}:{' '}
            <strong>{formatPrice(Number(booking.totalAmount) || 0)}</strong>
          </span>
          {view.advance > 0 && (
            <span>
              {t('customer.advanceDueLabel')}:{' '}
              <strong>{formatPrice(view.advance)}</strong>
            </span>
          )}
        </PricingMetaBar>
      )}

      <StatusNote>
        {t(view.noteKey)}
        {view.paymentHintKey && ` ${t(view.paymentHintKey)}`}
      </StatusNote>

      {booking.rejectionReason && (
        <StatusNote>
          <strong>{t('customer.rejectionReasonLabel')}:</strong>{' '}
          {booking.rejectionReason}
        </StatusNote>
      )}

      {isPlacedBooking(booking) && isContactVisible(booking.status) && (
        <VendorCard>
          <VendorLabel>{t('customer.bookingVendor')}</VendorLabel>
          <VendorName>
            {booking.counterpartyName ??
              booking.vendorName ??
              t('customer.bookingVendorPending')}
          </VendorName>
          {booking.counterpartyPhone ? (
            <VendorPhone href={`tel:${booking.counterpartyPhone}`}>
              {booking.counterpartyPhone}
            </VendorPhone>
          ) : (
            <StatusNote>{t('customer.bookingVendorNoPhone')}</StatusNote>
          )}
        </VendorCard>
      )}

      <BookingActions booking={booking} />
    </ListItem>
  );
}
