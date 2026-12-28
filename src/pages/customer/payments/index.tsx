import dayjs from 'dayjs';
import { Button } from 'antd';
import { CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppPagination } from '@/components/global/app-pagination';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  PAYMENT_TYPE_KEYS,
  PAYMENT_VIEW,
  PAYMENTS_PAGE_SIZE,
  useCustomerPayments,
} from './helper';
import {
  BookingRefChip,
  ItemTitle,
  List,
  ListItem,
  PageEyebrow,
  PageHeader,
  PageLead,
  PageTitle,
  PaymentAmount,
  PaymentIconBox,
  PaymentLeft,
  PaymentMeta,
  PaymentRight,
  PaymentRow,
  StatCard,
  StatLabel,
  StatValue,
  StatsGrid,
} from './styled';

export default function CustomerPaymentsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { payments, total, page, setPage, summary, ...query } =
    useCustomerPayments();

  if (query.isLoading) return <LoadingState />;
  if (query.isError) {
    return (
      <ErrorState
        message={t('customer.paymentsLoadError')}
        onRetry={query.refetch}
      />
    );
  }

  return (
    <>
      <PageHeader>
        <div>
          <PageEyebrow>{t('customer.payments')}</PageEyebrow>
          <PageTitle $palette={palette}>
            {t('customer.paymentHistory')}
          </PageTitle>
          <PageLead $palette={palette}>{t('customer.paymentsLead')}</PageLead>
        </div>
        <Link to={ROUTES.CUSTOMER_BOOKINGS}>
          <Button icon={<CreditCard size={15} />}>
            {t('customer.viewBookings')}
          </Button>
        </Link>
      </PageHeader>

      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('customer.totalPaid')}</StatLabel>
          <StatValue $palette={palette}>
            {formatPrice(summary.totalPaid)}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>{t('customer.totalPending')}</StatLabel>
          <StatValue $palette={palette}>
            {formatPrice(summary.totalPending)}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>
            {t('customer.totalRefunded')}
          </StatLabel>
          <StatValue $palette={palette}>
            {formatPrice(summary.totalRefunded)}
          </StatValue>
        </StatCard>
      </StatsGrid>

      {total === 0 ? (
        <EmptyState
          description={t('customer.noPayments')}
          action={
            <Link to={ROUTES.CUSTOMER_BOOKINGS}>
              <Button type="primary">{t('customer.viewBookings')}</Button>
            </Link>
          }
        />
      ) : (
        <>
          <List>
            {payments.map(payment => {
              const view = PAYMENT_VIEW[payment.status];
              return (
                <ListItem $palette={palette} key={payment.id}>
                  <PaymentRow>
                    <PaymentLeft>
                      <PaymentIconBox $tone={view.tone}>
                        <view.icon size={18} />
                      </PaymentIconBox>
                      <div>
                        <ItemTitle $palette={palette}>
                          {t(PAYMENT_TYPE_KEYS[payment.type])}
                        </ItemTitle>
                        <PaymentMeta $palette={palette}>
                          <BookingRefChip>
                            {t('customer.bookingRef', {
                              ref: payment.bookingId.slice(0, 8),
                            })}
                          </BookingRefChip>
                          <span>
                            {dayjs(payment.createdAt).format('D MMM YYYY')}
                          </span>
                        </PaymentMeta>
                      </div>
                    </PaymentLeft>
                    <PaymentRight>
                      <PaymentAmount>
                        {formatPrice(payment.amount)}
                      </PaymentAmount>
                      <AdminStatusBadge
                        status={payment.status}
                        label={t(view.labelKey)}
                      />
                    </PaymentRight>
                  </PaymentRow>
                </ListItem>
              );
            })}
          </List>
          <AppPagination
            current={page}
            total={total}
            pageSize={PAYMENTS_PAGE_SIZE}
            onChange={setPage}
          />
        </>
      )}
    </>
  );
}
