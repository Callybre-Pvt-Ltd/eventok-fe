import { useMemo, useState } from 'react';
import { Button, Popconfirm, Select, Table } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { LoadingState } from '@/components/global/loading-state';
import {
  AdminStatusBadge,
  AdminTableCard,
  AdminToolbar,
  AdminToolbarLeft,
  PriceCellText,
} from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { Payment } from '@/types';
import { useAdminPayments } from './helper';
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

export default function AdminPaymentsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const { payments, isLoading, refundMutation } = useAdminPayments();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const stats = useMemo(() => {
    const collected = payments
      .filter(p => p.status === 'completed')
      .reduce((sum, p) => sum + p.amount, 0);
    const pending = payments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0);
    const refunded = payments
      .filter(p => p.status === 'refunded')
      .reduce((sum, p) => sum + p.amount, 0);
    return { collected, pending, refunded };
  }, [payments]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return payments.filter(p => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.id.toLowerCase().includes(q) ||
        p.bookingId.toLowerCase().includes(q) ||
        p.status.toLowerCase().includes(q)
      );
    });
  }, [payments, search, statusFilter]);

  if (isLoading) return <LoadingState />;

  const columns: ColumnsType<Payment> = [
    {
      title: 'Payment ID',
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => <code>{id.slice(0, 8)}</code>,
    },
    {
      title: 'Booking Ref',
      dataIndex: 'bookingId',
      key: 'bookingId',
      render: (id: string) => <code>{id ? id.slice(0, 8) : '—'}</code>,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: number) => (
        <PriceCellText $accent>₹{amount.toLocaleString('en-IN')}</PriceCellText>
      ),
    },
    {
      title: 'Payment Type',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>
          {type}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => <AdminStatusBadge status={status} />,
    },
    {
      title: 'Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (val: string) =>
        new Date(val).toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right',
      render: (_, record) =>
        record.status === 'completed' ? (
          <Popconfirm
            title="Issue full refund?"
            description="This will trigger a refund via Razorpay for this payment."
            okText="Refund"
            cancelText="Cancel"
            onConfirm={() => refundMutation.mutate(record.id)}
          >
            <Button size="small" danger loading={refundMutation.isPending}>
              {t('admin.refund')}
            </Button>
          </Popconfirm>
        ) : (
          <span style={{ color: 'var(--color-text-muted)' }}>—</span>
        ),
    },
  ];

  return (
    <>
      <PageHeader>
        <div>
          <PageEyebrow>Finance &amp; Settlements</PageEyebrow>
          <PageTitle $palette={palette}>{t('admin.payments')}</PageTitle>
          <PageLead $palette={palette}>
            Monitor advance collections, Razorpay transaction statuses, and
            issue booking refunds.
          </PageLead>
        </div>
      </PageHeader>

      <StatsGrid>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Collected Volume</StatLabel>
          <StatValue $palette={palette}>
            ₹{stats.collected.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Pending</StatLabel>
          <StatValue $palette={palette}>
            ₹{stats.pending.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
        <StatCard $palette={palette}>
          <StatLabel $palette={palette}>Refunded</StatLabel>
          <StatValue $palette={palette}>
            ₹{stats.refunded.toLocaleString('en-IN')}
          </StatValue>
        </StatCard>
      </StatsGrid>

      <AdminToolbar>
        <AdminToolbarLeft>
          <div style={{ width: 'min(100%, 280px)' }}>
            <CustomAntdSearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search payment or booking ID..."
            />
          </div>
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            size="large"
            style={{ width: 170 }}
            options={[
              { value: 'all', label: 'All statuses' },
              { value: 'completed', label: 'Completed' },
              { value: 'pending', label: 'Pending' },
              { value: 'refunded', label: 'Refunded' },
              { value: 'failed', label: 'Failed' },
            ]}
          />
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminTableCard>
        <Table
          dataSource={filtered}
          columns={columns}
          rowKey="id"
          scroll={{ x: 'max-content' }}
          pagination={{ pageSize: 10, showSizeChanger: false }}
          locale={{ emptyText: 'No payments found' }}
        />
      </AdminTableCard>
    </>
  );
}
