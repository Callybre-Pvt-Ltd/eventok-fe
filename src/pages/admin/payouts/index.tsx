import { Button, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { AdminPageHeader } from '@/components/admin/page-header';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
  CellSecondary,
  CellStack,
  FilterButton,
  FilterGroup,
  PriceCellText,
} from '@/components/ui/admin-table';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { AdminPayout } from '@/services/adminService';
import { formatDate, formatRupees, shortId } from '@/utils/admin/format';
import { NEXT_STATUS, PAYOUT_FILTERS, useAdminPayouts } from './helper';
import { StatCard, StatLabel, StatsGrid, StatValue } from './styled';

export default function AdminPayoutsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const {
    table,
    vendorNames,
    summary,
    status,
    setStatus,
    advance,
    advancingId,
  } = useAdminPayouts();

  const stats = [
    { label: t('admin.payoutsWaiting'), value: summary?.total_pending },
    { label: t('admin.payoutsPaid'), value: summary?.total_paid },
  ];

  const columns: ColumnsType<AdminPayout> = [
    {
      title: t('admin.bookingVendor'),
      key: 'vendor',
      render: (_, payout) => (
        <CellStack>
          <CellPrimary>
            {vendorNames.get(payout.vendor_id) ?? shortId(payout.vendor_id)}
          </CellPrimary>
          <CellSecondary>
            {t('admin.bookingTitle', { id: shortId(payout.booking_id) })}
          </CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.payoutCollected'),
      dataIndex: 'amount',
      key: 'amount',
      align: 'right',
      render: (amount: string) => formatRupees(amount),
    },
    {
      title: t('admin.payoutCommission'),
      dataIndex: 'platform_commission',
      key: 'platform_commission',
      align: 'right',
      render: (amount: string) => formatRupees(amount),
    },
    {
      title: t('admin.payoutVendorGets'),
      dataIndex: 'vendor_amount',
      key: 'vendor_amount',
      align: 'right',
      render: (amount: string) => (
        <PriceCellText>{formatRupees(amount)}</PriceCellText>
      ),
    },
    {
      title: t('admin.status'),
      key: 'status',
      render: (_, payout) => (
        <CellStack>
          <div>
            <AdminStatusBadge
              status={payout.status}
              label={t(`admin.statuses.${payout.status.toLowerCase()}`)}
            />
          </div>
          {payout.released_at && (
            <CellSecondary>{formatDate(payout.released_at)}</CellSecondary>
          )}
        </CellStack>
      ),
    },
    {
      title: t('admin.payoutNextStep'),
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, payout) => {
        const next = NEXT_STATUS[payout.status];
        if (!next) return '—';
        return (
          <Popconfirm
            title={t(`admin.payoutSteps.${next}.title`)}
            description={t(`admin.payoutSteps.${next}.prompt`, {
              amount: formatRupees(payout.vendor_amount),
            })}
            okText={t(`admin.payoutSteps.${next}.label`)}
            cancelText={t('admin.cancel')}
            onConfirm={() => advance({ id: payout.id, next })}
          >
            <Button
              size="small"
              type="primary"
              loading={advancingId === payout.id}
            >
              {t(`admin.payoutSteps.${next}.label`)}
            </Button>
          </Popconfirm>
        );
      },
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navFinance')}
        title={t('admin.payouts')}
        lead={t('admin.payoutsLead')}
      />

      <StatsGrid>
        {stats.map(stat => (
          <StatCard key={stat.label} $palette={palette}>
            <StatLabel $palette={palette}>{stat.label}</StatLabel>
            <StatValue $palette={palette}>
              {stat.value === undefined ? '—' : formatRupees(stat.value)}
            </StatValue>
          </StatCard>
        ))}
      </StatsGrid>

      <AdminToolbar>
        <AdminToolbarLeft>
          <FilterGroup>
            {PAYOUT_FILTERS.map(filter => (
              <FilterButton
                key={filter}
                type="button"
                $active={status === filter}
                aria-pressed={status === filter}
                onClick={() => setStatus(filter)}
              >
                {t(`admin.statusFilters.${filter}`)}
              </FilterButton>
            ))}
          </FilterGroup>
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.payoutsEmpty')}
      />
    </>
  );
}
