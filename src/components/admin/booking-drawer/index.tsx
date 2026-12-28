import { Alert, Button, Drawer, Popconfirm } from 'antd';
import { useTranslation } from 'react-i18next';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { Section, SectionLabel } from '@/components/ui/form-modal';
import { ROUTES } from '@/constants/routes';
import type { Booking } from '@/types';
import { formatDate, formatRupees, shortId } from '@/utils/admin/format';
import { useBookingDrawer } from './helper';
import {
  Detail,
  DetailGrid,
  DetailLabel,
  DetailValue,
  DrawerBody,
  FooterActions,
  Heading,
  ItemTitle,
  PaymentLink,
} from './styled';
import { formatEventTime } from '@/utils/event-time';

interface BookingDrawerProps {
  booking: Booking | null;
  onChange: (booking: Booking) => void;
  onClose: () => void;
}

export function BookingDrawer({
  booking,
  onChange,
  onClose,
}: BookingDrawerProps) {
  const { t } = useTranslation();
  const { actions, promptKey, needsRefund, run, pendingAction } =
    useBookingDrawer(booking, onChange);

  const row = (label: string, value: string | number | null | undefined) => (
    <Detail key={label}>
      <DetailLabel>{label}</DetailLabel>
      <DetailValue>{value || t('admin.notProvided')}</DetailValue>
    </Detail>
  );

  const paymentsLink = booking
    ? `${ROUTES.ADMIN_PAYMENTS}?booking=${booking.id}`
    : ROUTES.ADMIN_PAYMENTS;

  return (
    <Drawer
      open={booking !== null}
      onClose={onClose}
      size={520}
      styles={{ wrapper: { maxWidth: '100vw' } }}
      title={t('admin.bookingTitle', {
        id: booking?.consolidatedReference || shortId(booking?.id),
      })}
      footer={
        actions.length > 0 && (
          <FooterActions>
            {actions.map(action => (
              <Popconfirm
                key={action}
                title={t(`admin.bookingActions.${action}.title`)}
                description={t(promptKey(action))}
                okText={t(`admin.bookingActions.${action}.label`)}
                cancelText={t('admin.back')}
                onConfirm={() => run(action)}
                disabled={pendingAction !== null}
              >
                <Button
                  type={action === 'cancel' ? 'default' : 'primary'}
                  danger={action === 'cancel'}
                  loading={pendingAction === action}
                  disabled={pendingAction !== null}
                >
                  {t(`admin.bookingActions.${action}.label`)}
                </Button>
              </Popconfirm>
            ))}
          </FooterActions>
        )
      }
    >
      {booking && (
        <DrawerBody>
          <Heading>
            <ItemTitle>{booking.serviceName || booking.eventType}</ItemTitle>
            <AdminStatusBadge
              status={booking.status}
              label={t(`admin.statuses.${booking.status}`)}
            />
          </Heading>

          {needsRefund && (
            <Alert
              type="warning"
              showIcon
              title={t('admin.bookingRefundNeeded')}
              action={
                <PaymentLink to={paymentsLink}>
                  {t('admin.bookingOpenPayment')}
                </PaymentLink>
              }
            />
          )}
          {booking.rejectionReason && (
            <Alert
              type="error"
              showIcon
              title={t('admin.bookingDeclinedBecause')}
              description={booking.rejectionReason}
            />
          )}

          <Section>
            <SectionLabel>{t('admin.bookingEvent')}</SectionLabel>
            <DetailGrid>
              {row(t('admin.bookingDate'), formatDate(booking.eventDate))}
              {row(t('admin.bookingTime'), formatEventTime(booking.eventTime))}
              {row(t('admin.bookingEventType'), booking.eventType)}
              {row(t('admin.bookingGuests'), booking.guestCount)}
              {row(t('admin.location'), booking.eventLocation)}
              {row(t('admin.bookingPlaced'), formatDate(booking.createdAt))}
              {row(t('admin.bookingNotes'), booking.notes)}
            </DetailGrid>
          </Section>

          <Section>
            <SectionLabel>{t('admin.bookingCustomer')}</SectionLabel>
            <DetailGrid>
              {row(t('admin.name'), booking.customerName)}
              {row(t('admin.mobileNumber'), booking.customerPhone)}
              {row(t('admin.email'), booking.customerEmail)}
            </DetailGrid>
          </Section>

          <Section>
            <SectionLabel>{t('admin.bookingVendor')}</SectionLabel>
            <DetailGrid>
              {row(t('admin.name'), booking.vendorName)}
              {row(t('admin.mobileNumber'), booking.vendorPhone)}
            </DetailGrid>
          </Section>

          <Section>
            <SectionLabel>{t('admin.bookingPayment')}</SectionLabel>
            <DetailGrid>
              {row(t('admin.bookingTotal'), formatRupees(booking.totalAmount))}
              {row(
                t('admin.bookingAdvance'),
                booking.advanceAmount && formatRupees(booking.advanceAmount),
              )}
              {row(
                t('admin.bookingPaymentStatus'),
                booking.paymentStatus
                  ? t(`admin.statuses.${booking.paymentStatus.toLowerCase()}`)
                  : t('admin.bookingNoPayment'),
              )}
            </DetailGrid>
            {booking.paymentStatus && (
              <PaymentLink to={paymentsLink}>
                {t('admin.bookingOpenPayment')}
              </PaymentLink>
            )}
          </Section>
        </DrawerBody>
      )}
    </Drawer>
  );
}
