import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  PriceCellText,
} from '@/components/ui/admin-table';
import type { AdminRefund } from '@/services/adminService';
import { formatDate, formatRupees, shortId } from '@/utils/admin/format';
import { REFUND_STATUS_FILTERS, useAdminRefunds } from './helper';
import { ReasonText } from './styled';

export default function AdminRefundsPage() {
  const { t } = useTranslation();
  const { table, vendorNames, status, setStatus } = useAdminRefunds();

  const columns: ColumnsType<AdminRefund> = [
    {
      title: t('admin.refundId'),
      dataIndex: 'id',
      key: 'id',
      render: (id: string) => shortId(id),
    },
    {
      title: t('admin.bookingId'),
      dataIndex: 'booking_id',
      key: 'booking_id',
      render: (id: string | null) => shortId(id),
    },
    {
      title: t('admin.bookingVendor'),
      dataIndex: 'vendor_id',
      key: 'vendor_id',
      render: (id: string | null) => (id && vendorNames.get(id)) || '—',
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
      title: t('admin.reason'),
      dataIndex: 'reason',
      key: 'reason',
      render: (reason: string | null) => (
        <ReasonText>{reason || '—'}</ReasonText>
      ),
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (value: string) => (
        <AdminStatusBadge
          status={value}
          label={t(`admin.statuses.${value.toLowerCase()}`)}
        />
      ),
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) => formatDate(value),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navFinance')}
        title={t('admin.refunds')}
        lead={t('admin.refundsLead')}
      />
      <AdminToolbar>
        <AdminToolbarLeft>
          <FilterSelect
            value={status}
            onChange={setStatus}
            label={t('admin.status')}
            options={REFUND_STATUS_FILTERS.map(value => ({
              value,
              label: t(`admin.statusFilters.${value}`),
            }))}
          />
        </AdminToolbarLeft>
      </AdminToolbar>
      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.noRefunds')}
      />
    </>
  );
}
