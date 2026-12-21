import { useMemo } from 'react';
import { Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { LoadingState } from '@/components/global/loading-state';
import {
  AdminStatusBadge,
  AdminTableCard,
  PriceCellText,
} from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { AdminRefund } from '@/services/paymentService';
import { useAdminRefunds } from './helper';
import {
  PageEyebrow,
  PageHeader,
  PageLead,
  PageTitle,
  StatCard,
  StatLabel,
  StatValue,
  StatsGrid,
} from './styled';

export default function AdminRefundsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { refunds, isLoading } = useAdminRefunds();

  const summary = useMemo(() => {
    const totalAmount = refunds.reduce((sum, r) => sum + r.amount, 0);
    const completedCount = refunds.filter(r => r.status === 'completed').length;
    return { totalAmount, completedCount };
  }, [refunds]);

  if (isLoading) return <LoadingState />;

  const columns: ColumnsType<AdminRefund> = [
    {
      title: t('admin.refundId'),
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => <code>{id.slice(0, 8)}</code>,
    },
    {
      title: t('admin.bookingId'),
      dataIndex: 'bookingId',
      key: 'bookingId',
      render: (id: string | null) => (id ? <code>{id.slice(0, 8)}</code> : '—'),
    },
    {
      title: t('admin.amount'),
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: number) => (
        <PriceCellText $accent>₹{amount.toLocaleString('en-IN')}</PriceCellText>
      ),
    },
    {
      title: t('admin.reason'),
      dataIndex: 'reason',
      key: 'reason',
      render: (reason: string | null) => reason || '—',
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => <AdminStatusBadge status={status} />,
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value: string) =>
        new Date(value).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
    },
  ];

  return (
    <>
      <PageHeader>
        <div>
          <PageEyebrow>Finance &amp; Settlements</PageEyebrow>
          <PageTitle $palette={palette}>{t('admin.refunds')}</PageTitle>
          <PageLead $palette={palette}>
            Track automated vendor-rejection refunds and manual settlement
            reversals.
          </PageLead>
        </div>
      </PageHeader>

      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Total Refund Volume</StatLabel>
          <StatValue $palette={palette}>
            ₹{summary.totalAmount.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Completed Refunds</StatLabel>
          <StatValue $palette={palette}>{summary.completedCount}</StatValue>
        </StatCard>
      </StatsGrid>

      <AdminTableCard>
        <Table
          dataSource={refunds}
          columns={columns}
          rowKey="id"
          scroll={{ x: 'max-content' }}
          pagination={{ pageSize: 10, showSizeChanger: false }}
          locale={{ emptyText: t('admin.noRefunds') }}
        />
      </AdminTableCard>
    </>
  );
}
