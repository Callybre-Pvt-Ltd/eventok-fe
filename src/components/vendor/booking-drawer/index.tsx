import { Drawer, Tag } from 'antd';
import { Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Booking } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import { VendorBookingActions } from '../booking-actions';
import type { VendorBookingActionHandlers } from '../booking-actions/helper';
import { describeBookingDetails } from './helper';
import {
  AddressCardBox,
  ContactLink,
  DrawerFooterActions,
  DrawerHeaderMeta,
  DrawerLabel,
  DrawerSection,
  DrawerValue,
  MetaRow,
  PreviewThumb,
  PricingCardBox,
  PricingRow,
  PricingRowDivider,
  RefundNotice,
  StrongText,
  SwatchDot,
  SwatchGroup,
  TagsGroup,
} from './styled';

interface VendorBookingDrawerProps {
  booking: Booking | null;
  handlers: VendorBookingActionHandlers;
  onClose: () => void;
}

export function VendorBookingDrawer({
  booking,
  handlers,
  onClose,
}: VendorBookingDrawerProps) {
  const { t } = useTranslation();

  return (
    <Drawer
      title={t('vendor.bookingDetailsTitle')}
      open={Boolean(booking)}
      onClose={onClose}
      size={460}
    >
      {booking && <BookingDetails booking={booking} handlers={handlers} />}
    </Drawer>
  );
}

function BookingDetails({
  booking,
  handlers,
}: {
  booking: Booking;
  handlers: VendorBookingActionHandlers;
}) {
  const { t } = useTranslation();
  const view = describeBookingDetails(booking);

  return (
    <>
      <DrawerSection>
        <DrawerHeaderMeta>
          <code>{view.ref}</code>
          <TagsGroup>
            {booking.consolidatedReference && (
              <Tag color="orange">{booking.consolidatedReference}</Tag>
            )}
            <Tag color={view.statusColor}>{t(view.statusKey)}</Tag>
          </TagsGroup>
        </DrawerHeaderMeta>
        <MetaRow>
          {t('vendor.bookedOn')}: {view.bookedOn}
        </MetaRow>
      </DrawerSection>

      <DrawerSection>
        <DrawerLabel>{t('vendor.serviceDetails')}</DrawerLabel>
        <DrawerValue>
          <StrongText>
            {booking.serviceName || t('vendor.serviceOrPackage')}
          </StrongText>
          {booking.eventType && <MetaRow>{booking.eventType}</MetaRow>}
          {booking.guestCount > 0 && (
            <MetaRow>
              {t('vendor.guestCountLabel')}: {booking.guestCount}
            </MetaRow>
          )}
        </DrawerValue>
      </DrawerSection>

      <DrawerSection>
        <DrawerLabel>{t('vendor.eventDate')}</DrawerLabel>
        <DrawerValue>
          <StrongText>{view.eventDate}</StrongText>
          {booking.eventTime && (
            <MetaRow>
              {t('vendor.eventTime')}: {booking.eventTime}
            </MetaRow>
          )}
        </DrawerValue>
      </DrawerSection>

      <DrawerSection>
        <DrawerLabel>{t('vendor.venueAddress')}</DrawerLabel>
        <AddressCardBox>
          {view.address.primaryLine ? (
            <StrongText>{view.address.primaryLine}</StrongText>
          ) : (
            <MetaRow>{t('vendor.noAddressProvided')}</MetaRow>
          )}
          {view.address.secondaryLine && (
            <MetaRow>{view.address.secondaryLine}</MetaRow>
          )}
          {view.address.recipientLine && (
            <MetaRow>{view.address.recipientLine}</MetaRow>
          )}
        </AddressCardBox>
      </DrawerSection>

      <DrawerSection>
        <DrawerLabel>{t('vendor.customerDetails')}</DrawerLabel>
        <DrawerValue>
          <StrongText>
            {booking.customerName || t('vendor.customer')}
          </StrongText>
        </DrawerValue>
        {booking.customerPhone ? (
          <ContactLink href={`tel:${booking.customerPhone}`}>
            <Phone size={14} /> {booking.customerPhone}
          </ContactLink>
        ) : (
          <MetaRow>{t('vendor.noCustomerPhone')}</MetaRow>
        )}
        {booking.customerEmail && (
          <ContactLink href={`mailto:${booking.customerEmail}`}>
            <Mail size={14} /> {booking.customerEmail}
          </ContactLink>
        )}
      </DrawerSection>

      {booking.notes && (
        <DrawerSection>
          <DrawerLabel>{t('vendor.customerNotes')}</DrawerLabel>
          <DrawerValue>{booking.notes}</DrawerValue>
        </DrawerSection>
      )}

      <DrawerSection>
        <DrawerLabel>
          {t(
            view.showPayment ? 'vendor.pricingSummary' : 'vendor.priceSummary',
          )}
        </DrawerLabel>
        <PricingCardBox>
          <PricingRow>
            <span>{t('vendor.amount')}</span>
            <StrongText>{formatPrice(view.total)}</StrongText>
          </PricingRow>
          {view.showPayment && (
            <>
              <PricingRow>
                <span>{t('vendor.paymentStatus')}</span>
                <Tag color={view.payment.color}>{t(view.payment.labelKey)}</Tag>
              </PricingRow>
              {view.paid > 0 ? (
                <PricingRow>
                  <span>{t('vendor.advancePaid')}</span>
                  <StrongText>{formatPrice(view.paid)}</StrongText>
                </PricingRow>
              ) : (
                view.advance > 0 && (
                  <PricingRow>
                    <span>{t('vendor.advanceNotPaid')}</span>
                    <span>{formatPrice(view.advance)}</span>
                  </PricingRow>
                )
              )}
              <PricingRowDivider>
                <span>{t('vendor.remaining')}</span>
                <span>{formatPrice(view.remaining)}</span>
              </PricingRowDivider>
            </>
          )}
        </PricingCardBox>
      </DrawerSection>

      {booking.addonSelections && booking.addonSelections.length > 0 && (
        <DrawerSection>
          <DrawerLabel>{t('vendor.addonsLabel')}</DrawerLabel>
          <PricingCardBox>
            {booking.addonSelections.map(addon => (
              <PricingRow key={addon.addon_id}>
                <span>
                  {addon.name} × {addon.quantity}
                </span>
                <StrongText>
                  {formatPrice(Number(addon.unit_price) * addon.quantity)}
                </StrongText>
              </PricingRow>
            ))}
          </PricingCardBox>
        </DrawerSection>
      )}

      {view.customization.selections.length > 0 && (
        <DrawerSection>
          <DrawerLabel>{t('vendor.customizationsLabel')}</DrawerLabel>
          {view.customization.combinationName && (
            <MetaRow>
              {t('vendor.customPalette')}:{' '}
              <StrongText>{view.customization.combinationName}</StrongText>
            </MetaRow>
          )}
          <SwatchGroup>
            {view.customization.selections.map((selection, index) => (
              <Tag key={`${selection.objectName}-${index}`}>
                {(selection.colors ?? []).map(color => (
                  <SwatchDot key={color} $color={color} />
                ))}{' '}
                {selection.objectName}:{' '}
                {(selection.colorNames ?? selection.colors ?? []).join(' & ')}
              </Tag>
            ))}
          </SwatchGroup>
          {view.customization.previewUrl && (
            <PreviewThumb
              src={view.customization.previewUrl}
              alt={t('vendor.customPreviewAlt')}
            />
          )}
        </DrawerSection>
      )}

      {view.isClosed && (booking.rejectionReason || view.refundKey) && (
        <DrawerSection>
          <RefundNotice>
            {booking.rejectionReason && (
              <div>
                <StrongText>{t('vendor.yourReason')}:</StrongText>{' '}
                {booking.rejectionReason}
              </div>
            )}
            {view.refundKey && (
              <div>
                {t(view.refundKey, {
                  amount: formatPrice(view.paid || view.advance),
                })}
              </div>
            )}
          </RefundNotice>
        </DrawerSection>
      )}

      {booking.status === 'in_progress' && (
        <DrawerSection>
          <MetaRow>{t('vendor.completionNote')}</MetaRow>
        </DrawerSection>
      )}

      <DrawerFooterActions>
        <VendorBookingActions booking={booking} handlers={handlers} />
      </DrawerFooterActions>
    </>
  );
}
