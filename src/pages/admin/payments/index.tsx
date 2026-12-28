import { Button, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import { RefundModal } from '@/components/admin/refund-modal';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellSecondary,
  CellStack,
  PriceCellText,
} from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { AdminPayment } from '@/services/adminService';
import { formatDate, formatRupees, shortId } from '@/utils/admin/format';
import { PAYMENT_STATUS_FILTERS, useAdminPayments } from './helper';
import { StatCard, StatLabel, StatsGrid, StatValue } from './styled';

export default function AdminPaymentsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const {
    table,
    summary,
    summaryFailed,
    status,
    setStatus,
    bookingId,
    clearBooking,
    refundsReady,
    refundState,
    refundable,
    refundTarget,
    setRefundTarget,
  } = useAdminPayments();

  const stats = [
    { label: t('admin.paymentsCollected'), value: summary?.gross_revenue },
    { label: t('admin.paymentsCommission'), value: summary?.total_commissions },
    { label: t('admin.paymentsRefunded'), value: summary?.total_refunded },
  ];

  const columns: ColumnsType<AdminPayment> = [
    {
      title: t('admin.paymentId'),
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => shortId(id),
    },
    {
      title: t('admin.bookingId'),
      dataIndex: 'booking_id',
      key: 'booking_id',
      render: (id: string) => shortId(id),
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.amount'),
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: string) => (
        <PriceCellText>{formatRupees(amount)}</PriceCellText>
      ),
    },
    {
      title: t('admin.status'),
      key: 'status',
      render: (_, payment) => {
        const value = payment.status.toLowerCase();
        const refund = refundState.get(payment.id);
        return (
          <CellStack>
            <div>
              <AdminStatusBadge
                status={value}
                label={t(`admin.statuses.${value}`)}
              />
            </div>
            {refund && payment.status !== 'REFUNDED' && (
              <CellSecondary>
                {t(
                  refund.processing
                    ? 'admin.refundProcessing'
                    : 'admin.refundDone',
                  { amount: formatRupees(refund.reserved) },
                )}
              </CellSecondary>
            )}
          </CellStack>
        );
      },
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, payment) =>
        refundsReady && refundable(payment) > 0 ? (
          <Button size="small" danger onClick={() => setRefundTarget(payment)}>
            {t('admin.refund')}
          </Button>
        ) : (
          '—'
        ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navFinance')}
        title={t('admin.payments')}
        lead={t('admin.paymentsLead')}
      />

      <StatsGrid>
        {stats.map(stat => (
          <StatCard key={stat.label} $palette={palette}>
            <StatLabel $palette={palette}>{stat.label}</StatLabel>
            <StatValue $palette={palette}>
              {summaryFailed || stat.value === undefined
                ? '—'
                : formatRupees(stat.value)}
            </StatValue>
          </StatCard>
        ))}
      </StatsGrid>

      <AdminToolbar>
        <AdminToolbarLeft>
          <FilterSelect
            value={status}
            onChange={setStatus}
            label={t('admin.status')}
            options={PAYMENT_STATUS_FILTERS.map(value => ({
              value,
              label: t(`admin.statusFilters.${value}`),
            }))}
          />
          {bookingId && (
            <Tag closable onClose={clearBooking}>
              {t('admin.paymentsForBooking', { id: shortId(bookingId) })}
            </Tag>
          )}
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.paymentsEmpty')}
      />

      {refundTarget && (
        <RefundModal
          payment={refundTarget}
          refundable={refundable(refundTarget)}
          onClose={() => setRefundTarget(null)}
        />
      )}
    </>
  );
}
