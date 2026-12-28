import { Button, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminTableCard } from '@/components/ui/admin-table';
import type { Booking } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import { VendorBookingActions } from '../booking-actions';
import type { VendorBookingActionHandlers } from '../booking-actions/helper';
import { describeRow } from './helper';
import {
  CardTitle,
  CellStack,
  ContactLink,
  DesktopTableWrap,
  MetaRow,
  MobileBookingCard,
  MobileBookingList,
  MobileCardActions,
  MobileCardHead,
  RefButton,
  StrongText,
  TagsGroup,
} from './styled';
import { formatEventTime } from '@/utils/event-time';

interface VendorBookingListProps {
  bookings: Booking[];
  handlers: VendorBookingActionHandlers;
  onOpen: (booking: Booking) => void;
}

export function VendorBookingList({
  bookings,
  handlers,
  onOpen,
}: VendorBookingListProps) {
  const { t } = useTranslation();

  const columns: ColumnsType<Booking> = [
    {
      title: t('vendor.bookingId'),
      key: 'id',
      render: (_, booking) => {
        const row = describeRow(booking);
        return (
          <CellStack>
            <RefButton>
              <Button
                type="link"
                aria-label={`${t('vendor.viewDetails')} ${row.ref}`}
                onClick={event => {
                  event.stopPropagation();
                  onOpen(booking);
                }}
              >
                {row.ref}
              </Button>
            </RefButton>
            {booking.consolidatedReference && (
              <Tag color="orange">{booking.consolidatedReference}</Tag>
            )}
            <MetaRow>
              {t('vendor.bookedOn')}: {row.bookedOn}
            </MetaRow>
          </CellStack>
        );
      },
    },
    {
      title: t('vendor.customer'),
      key: 'customer',
      render: (_, booking) => (
        <CellStack>
          <StrongText>
            {booking.customerName || t('vendor.customer')}
          </StrongText>
          {booking.customerPhone && (
            <MetaRow>
              <ContactLink
                href={`tel:${booking.customerPhone}`}
                onClick={event => event.stopPropagation()}
              >
                {booking.customerPhone}
              </ContactLink>
            </MetaRow>
          )}
          <MetaRow>{describeRow(booking).address}</MetaRow>
        </CellStack>
      ),
    },
    {
      title: t('vendor.serviceOrPackage'),
      key: 'service',
      render: (_, booking) => (
        <CellStack>
          <StrongText>
            {booking.serviceName || t('vendor.serviceOrPackage')}
          </StrongText>
          {booking.eventType && <MetaRow>{booking.eventType}</MetaRow>}
          {booking.guestCount > 0 && (
            <MetaRow>
              {t('vendor.guestCountLabel')}: {booking.guestCount}
            </MetaRow>
          )}
        </CellStack>
      ),
    },
    {
      title: t('vendor.eventDate'),
      key: 'date',
      render: (_, booking) => (
        <CellStack>
          <StrongText>{describeRow(booking).eventDate}</StrongText>
          {booking.eventTime && (
            <MetaRow>{formatEventTime(booking.eventTime)}</MetaRow>
          )}
        </CellStack>
      ),
    },
    {
      title: t('vendor.amount'),
      key: 'amount',
      render: (_, booking) => {
        const { payment } = describeRow(booking);
        return (
          <CellStack>
            <StrongText>
              {formatPrice(Number(booking.totalAmount) || 0)}
            </StrongText>
            {payment && (
              <TagsGroup>
                <Tag color={payment.color}>{t(payment.labelKey)}</Tag>
              </TagsGroup>
            )}
          </CellStack>
        );
      },
    },
    {
      title: t('vendor.status'),
      key: 'status',
      render: (_, booking) => {
        const row = describeRow(booking);
        return <Tag color={row.statusColor}>{t(row.statusKey)}</Tag>;
      },
    },
    {
      title: t('vendor.action'),
      key: 'action',
      fixed: 'right',
      render: (_, booking) => (
        <VendorBookingActions booking={booking} handlers={handlers} />
      ),
    },
  ];

  return (
    <>
      <DesktopTableWrap>
        <AdminTableCard>
          <Table
            dataSource={bookings}
            columns={columns}
            rowKey="id"
            size="middle"
            tableLayout="auto"
            pagination={false}
            scroll={{ x: 1000 }}
            onRow={booking => ({ onClick: () => onOpen(booking) })}
          />
        </AdminTableCard>
      </DesktopTableWrap>

      <MobileBookingList>
        {bookings.map(booking => {
          const row = describeRow(booking);
          return (
            <MobileBookingCard key={booking.id} onClick={() => onOpen(booking)}>
              <MobileCardHead>
                <div>
                  <TagsGroup>
                    <code>{row.ref}</code>
                    {booking.consolidatedReference && (
                      <Tag color="orange">{booking.consolidatedReference}</Tag>
                    )}
                  </TagsGroup>
                  <CardTitle>
                    {booking.serviceName || t('vendor.serviceOrPackage')}
                  </CardTitle>
                </div>
                <Tag color={row.statusColor}>{t(row.statusKey)}</Tag>
              </MobileCardHead>
              <CellStack>
                <StrongText>
                  {booking.customerName || t('vendor.customer')}
                </StrongText>
                {booking.customerPhone && (
                  <MetaRow>{booking.customerPhone}</MetaRow>
                )}
                {row.address && <MetaRow>{row.address}</MetaRow>}
                <MetaRow>
                  {t('vendor.eventDate')}: {row.eventDate}
                  {booking.eventTime
                    ? ` · ${formatEventTime(booking.eventTime)}`
                    : ''}
                </MetaRow>
                <TagsGroup>
                  <StrongText>
                    {formatPrice(Number(booking.totalAmount) || 0)}
                  </StrongText>
                  {row.payment && (
                    <Tag color={row.payment.color}>
                      {t(row.payment.labelKey)}
                    </Tag>
                  )}
                </TagsGroup>
              </CellStack>
              <MobileCardActions>
                <VendorBookingActions
                  booking={booking}
                  handlers={handlers}
                  onViewDetails={onOpen}
                />
              </MobileCardActions>
            </MobileBookingCard>
          );
        })}
      </MobileBookingList>
    </>
  );
}
