import dayjs from 'dayjs';
import { Tag } from 'antd';
import { useTranslation } from 'react-i18next';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { Booking, ConsolidatedBooking } from '@/types';
import {
  consolidatedLabelKey,
  consolidatedTone,
  rawStatusTone,
} from '@/utils/customer-bookings';
import { formatPrice } from '@/utils/storefront/pricing';
import { BookingActions } from '../booking-actions';
import { describeGroup } from './helper';
import {
  AddressSnapshotBox,
  BookingHead,
  ConsolidatedRef,
  ItemMeta,
  ItemTitle,
  ListItem,
  ModeLabel,
  PricingMetaBar,
  RefHeaderRow,
  StatusBadge,
  StatusNote,
  StatusTagsCluster,
  SubItemCard,
  SubItemMeta,
  SubItemRow,
  SubItemsStack,
  SubItemTitle,
  VendorCard,
  VendorLabel,
  VendorName,
  VendorPhone,
} from './styled';
import { formatEventTime } from '@/utils/event-time';

interface ConsolidatedCardProps {
  group: ConsolidatedBooking;
  bookingsById: Map<string, Booking>;
}

export function ConsolidatedCard({
  group,
  bookingsById,
}: ConsolidatedCardProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const view = describeGroup(group, bookingsById);

  return (
    <ListItem $palette={palette}>
      <BookingHead>
        <div>
          <RefHeaderRow>
            <ConsolidatedRef>{group.reference_code}</ConsolidatedRef>
            <ModeLabel>
              {group.source_mode === 'smart_package'
                ? group.smart_package_name || t('customer.groupSmartPackage')
                : t('customer.groupCustomEvent')}
            </ModeLabel>
          </RefHeaderRow>
          <ItemTitle $palette={palette}>
            {group.event_type} · {group.location}
          </ItemTitle>
        </div>

        <StatusBadge $tone={consolidatedTone(group.overall_status)}>
          {t(consolidatedLabelKey(group.overall_status))} (
          {group.confirmed_count}/{group.total_items})
        </StatusBadge>
      </BookingHead>

      <ItemMeta $palette={palette}>
        {t('customer.bookedOn')}:{' '}
        {dayjs(group.created_at).format('DD MMM YYYY')} ·{' '}
        {t('customer.eventDate')}:{' '}
        <strong>{dayjs(group.event_date).format('DD MMM YYYY')}</strong>
        {group.event_time ? ` · ${formatEventTime(group.event_time)}` : ''}
        {group.guest_count
          ? ` · ${t('customer.guestsValue', { guests: group.guest_count })}`
          : ''}
      </ItemMeta>

      {view.address && (
        <AddressSnapshotBox>
          <strong>{t('customer.venueAddressLabel')}:</strong> {view.address}
          {view.contactLine && <div>{view.contactLine}</div>}
        </AddressSnapshotBox>
      )}

      <PricingMetaBar>
        <span>
          {t('customer.bookingPricingLabel')}:{' '}
          <strong>{formatPrice(Number(group.total_amount) || 0)}</strong>
        </span>
        {view.advance > 0 && (
          <span>
            {t('customer.advanceDueLabel')}:{' '}
            <strong>{formatPrice(view.advance)}</strong>
          </span>
        )}
      </PricingMetaBar>

      {group.requirements && (
        <StatusNote>
          {t('customer.notes')}: {group.requirements}
        </StatusNote>
      )}

      <SubItemsStack>
        {view.items.map(item => (
          <SubItemCard key={item.booking_id}>
            <SubItemRow>
              <div>
                <SubItemTitle>{item.item_title}</SubItemTitle>
                <SubItemMeta>
                  {item.category_name || t('customer.groupItemFallback')} ·{' '}
                  {formatPrice(Number(item.total_amount) || 0)}
                </SubItemMeta>
                {item.movedTo && (
                  <SubItemMeta>
                    {t('customer.itemMovedTo', { date: item.movedTo })}
                  </SubItemMeta>
                )}
              </div>

              <StatusTagsCluster>
                {item.paymentTag && (
                  <Tag color={item.paymentTag.color}>
                    {t(item.paymentTag.labelKey)}
                  </Tag>
                )}
                <StatusBadge $tone={rawStatusTone(item.status)}>
                  {item.availability_label}
                </StatusBadge>
              </StatusTagsCluster>
            </SubItemRow>

            {item.booking?.rejectionReason && (
              <StatusNote>
                <strong>{t('customer.rejectionReasonLabel')}:</strong>{' '}
                {item.booking.rejectionReason}
              </StatusNote>
            )}

            {item.counterparty_name && (
              <VendorCard>
                <VendorLabel>{t('customer.bookingVendor')}</VendorLabel>
                <VendorName>{item.counterparty_name}</VendorName>
                {item.counterparty_phone && (
                  <VendorPhone href={`tel:${item.counterparty_phone}`}>
                    {item.counterparty_phone}
                  </VendorPhone>
                )}
              </VendorCard>
            )}

            {item.booking && <BookingActions booking={item.booking} />}
          </SubItemCard>
        ))}
      </SubItemsStack>
    </ListItem>
  );
}
