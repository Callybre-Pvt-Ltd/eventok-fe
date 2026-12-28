import { Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { Eye } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import { ServiceDrawer } from '@/components/admin/service-drawer';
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
import type { AdminApiService } from '@/services/vendorService';
import { formatDate, formatRupees } from '@/utils/admin/format';
import { SERVICE_STATUS_FILTERS, useAdminServices } from './helper';
import { ToolbarSearch } from './styled';

export default function AdminServicesPage() {
  const { t } = useTranslation();
  const {
    table,
    search,
    setSearch,
    status,
    setStatus,
    categoryId,
    setCategoryId,
    categoryOptions,
    categoryNames,
    vendorId,
    setVendorId,
    vendorOptions,
    selected,
    setSelected,
  } = useAdminServices();

  const columns: ColumnsType<AdminApiService> = [
    {
      title: t('admin.service'),
      key: 'title',
      render: (_, service) => (
        <CellStack>
          <CellPrimary>{service.title}</CellPrimary>
          <CellSecondary>{service.vendor_name || '—'}</CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.category'),
      dataIndex: 'category_id',
      key: 'category_id',
      render: (id: string) => categoryNames.get(id) ?? '—',
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.vendorPrice'),
      dataIndex: 'starting_price',
      key: 'starting_price',
      align: 'right',
      render: (price: string) => formatRupees(price),
    },
    {
      title: t('admin.customerPrice'),
      dataIndex: 'customer_price',
      key: 'customer_price',
      align: 'right',
      render: (price?: string) => (
        <PriceCellText>{price ? formatRupees(price) : '—'}</PriceCellText>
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
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, service) => (
        <Button
          size="small"
          icon={<Eye size={14} />}
          onClick={() => setSelected(service)}
        >
          {t('admin.view')}
        </Button>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navCatalogue')}
        title={t('admin.services')}
        lead={t('admin.servicesLead')}
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <ToolbarSearch>
            <CustomAntdSearchInput
              value={search}
              onChange={setSearch}
              placeholder={t('admin.serviceSearchPlaceholder')}
            />
          </ToolbarSearch>
          <FilterSelect
            value={status}
            onChange={setStatus}
            label={t('admin.status')}
            options={SERVICE_STATUS_FILTERS.map(value => ({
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
          <FilterSelect
            value={categoryId}
            onChange={setCategoryId}
            label={t('admin.category')}
            searchable
            options={[
              { value: FILTER_ALL, label: t('admin.allCategories') },
              ...categoryOptions,
            ]}
          />
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.servicesEmpty')}
      />

      {selected && (
        <ServiceDrawer
          service={selected}
          categoryName={categoryNames.get(selected.category_id)}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
