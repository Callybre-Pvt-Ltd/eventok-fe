import { Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BookingDrawer } from '@/components/admin/booking-drawer';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
  CellSecondary,
  CellStack,
  PriceCellText,
} from '@/components/ui/admin-table';
import { FILTER_ALL } from '@/constants/admin';
import type { Booking } from '@/types';
import { formatDate, formatRupees } from '@/utils/admin/format';
import { BOOKING_STATUS_FILTERS, useAdminBookings } from './helper';
import { ToolbarSearch } from './styled';

export default function AdminBookingsPage() {
  const { t } = useTranslation();
  const {
    table,
    search,
    setSearch,
    vendorId,
    setVendorId,
    vendorOptions,
    status,
    setStatus,
    selected,
    setSelected,
  } = useAdminBookings();

  const columns: ColumnsType<Booking> = [
    {
      title: t('admin.bookingItem'),
      key: 'item',
      render: (_, booking) => (
        <CellStack>
          <CellPrimary>{booking.serviceName || booking.eventType}</CellPrimary>
          <CellSecondary>
            {booking.vendorName || t('admin.bookingVendorUnassigned')}
          </CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.bookingCustomer'),
      key: 'customer',
      render: (_, booking) => (
        <CellStack>
          <CellPrimary>{booking.customerName || '—'}</CellPrimary>
          <CellSecondary>
            {booking.customerPhone || booking.customerEmail}
          </CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.bookingDate'),
      dataIndex: 'eventDate',
      key: 'eventDate',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.amount'),
      key: 'amount',
      align: 'right',
      render: (_, booking) => (
        <PriceCellText>{formatRupees(booking.totalAmount)}</PriceCellText>
      ),
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (value: string) => (
        <AdminStatusBadge status={value} label={t(`admin.statuses.${value}`)} />
      ),
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, booking) => (
        <Button
          size="small"
          icon={<Eye size={14} />}
          onClick={() => setSelected(booking)}
        >
          {t('admin.manage')}
        </Button>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navBookings')}
        title={t('admin.bookings')}
        lead={t('admin.bookingsLead')}
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <ToolbarSearch>
            <CustomAntdSearchInput
              value={search}
              onChange={setSearch}
              placeholder={t('admin.bookingSearchPlaceholder')}
            />
          </ToolbarSearch>
          <FilterSelect
            value={status}
            onChange={setStatus}
            label={t('admin.status')}
            options={BOOKING_STATUS_FILTERS.map(value => ({
              value,
              label: t(`admin.statusFilters.${value}`),
            }))}
          />
          <FilterSelect
            value={vendorId}
            onChange={setVendorId}
            label={t('admin.bookingVendor')}
            searchable
            options={[
              { value: FILTER_ALL, label: t('admin.allVendors') },
              ...vendorOptions,
            ]}
          />
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.bookingEmpty')}
      />

      <BookingDrawer
        booking={selected}
        onChange={setSelected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
