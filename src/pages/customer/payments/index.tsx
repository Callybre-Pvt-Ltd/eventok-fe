import { Button } from 'antd';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import type { PaymentStatus } from '@/types';
import { useCustomerPayments } from './helper';
import {
  BookingRefChip,
  ItemMeta,
  ItemTitle,
  List,
  ListItem,
  PageEyebrow,
  PageHeader,
  PageLead,
  PageTitle,
  PaymentIconBox,
  PaymentLeft,
  PaymentRight,
  PaymentRow,
  StatCard,
  StatLabel,
  StatValue,
  StatsGrid,
} from './styled';

function toneForPayment(
  status: PaymentStatus,
): 'success' | 'warning' | 'info' | 'error' {
  switch (status) {
    case 'completed':
      return 'success';
    case 'refunded':
      return 'info';
    case 'failed':
      return 'error';
    default:
      return 'warning';
  }
}

function iconForPayment(status: PaymentStatus) {
  switch (status) {
    case 'completed':
      return CheckCircle2;
    case 'refunded':
      return RotateCcw;
    case 'failed':
      return XCircle;
    default:
      return Clock;
  }
}

function labelForPaymentType(type: string): string {
  switch (type) {
    case 'advance':
      return 'Booking Advance';
    case 'full':
      return 'Full Settlement';
    case 'refund':
      return 'Refund';
    default:
      return type;
  }
}

export default function CustomerPaymentsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { payments, summary, isLoading } = useCustomerPayments();

  if (isLoading) return <LoadingState />;

  return (
    <>
      <PageHeader>
        <div>
          <PageEyebrow>Payments &amp; Deposits</PageEyebrow>
          <PageTitle $palette={palette}>
            {t('customer.paymentHistory')}
          </PageTitle>
          <PageLead $palette={palette}>
            Track booking advance deposits, online settlements, and refunds
            across all your EventOK reservations.
          </PageLead>
        </div>
        <Link to={ROUTES.CUSTOMER_BOOKINGS}>
          <Button icon={<CreditCard size={15} />}>View Bookings</Button>
        </Link>
      </PageHeader>

      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Total Paid</StatLabel>
          <StatValue $palette={palette}>
            ₹{summary.totalPaid.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Pending</StatLabel>
          <StatValue $palette={palette}>
            ₹{summary.totalPending.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Refunded</StatLabel>
          <StatValue $palette={palette}>
            ₹{summary.totalRefunded.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
      </StatsGrid>

      {payments.length === 0 ? (
        <EmptyState
          description={t('customer.noPayments')}
          action={
            <Link to={ROUTES.CUSTOMER_BOOKINGS}>
              <Button type="primary">Go to My Bookings</Button>
            </Link>
          }
        />
      ) : (
        <List>
          {payments.map(payment => {
            const tone = toneForPayment(payment.status);
            const Icon = iconForPayment(payment.status);
            const formattedDate = new Date(
              payment.createdAt,
            ).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            });
            return (
              <ListItem $palette={palette} key={payment.id}>
                <PaymentRow>
                  <PaymentLeft>
                    <PaymentIconBox $tone={tone}>
                      <Icon size={18} />
                    </PaymentIconBox>
                    <div>
                      <ItemTitle $palette={palette}>
                        {labelForPaymentType(payment.type)}
                      </ItemTitle>
                      <ItemMeta $palette={palette}>
                        <BookingRefChip>
                          Booking #{payment.bookingId.slice(0, 8)}
                        </BookingRefChip>
                        {' · '}
                        {formattedDate}
                      </ItemMeta>
                    </div>
                  </PaymentLeft>

                  <PaymentRight>
                    <strong
                      style={{ fontSize: '1.05rem', color: palette.text }}
                    >
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </strong>
                    <AdminStatusBadge status={payment.status} />
                  </PaymentRight>
                </PaymentRow>
              </ListItem>
            );
          })}
        </List>
      )}
    </>
  );
}
