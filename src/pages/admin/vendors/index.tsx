import { Button } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { FileText, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import { VendorReview } from '@/components/admin/vendor-review';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  AdminToolbarRight,
  CellPrimary,
  CellSecondary,
  CellStack,
  FilterButton,
  FilterGroup,
} from '@/components/ui/admin-table';
import type { VendorPrivate } from '@/types';
import { formatDate } from '@/utils/admin/format';
import {
  isWaiting,
  useAdminVendors,
  VENDOR_FILTERS,
  VENDOR_SORTS,
} from './helper';
import { ToolbarSearch } from './styled';

export default function AdminVendorsPage() {
  const { t } = useTranslation();
  const {
    vendors,
    counts,
    isFetching,
    error,
    refetch,
    pagination,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    sortBy,
    setSortBy,
    reviewTarget,
    openReview,
    closeReview,
  } = useAdminVendors();

  const columns: ColumnsType<VendorPrivate> = [
    {
      title: t('admin.business'),
      key: 'businessName',
      render: (_, vendor) => (
        <CellStack>
          <CellPrimary>{vendor.businessName}</CellPrimary>
          <CellSecondary>
            {[vendor.ownerName, vendor.mobileNumber]
              .filter(Boolean)
              .join(' · ') || t('admin.notProvided')}
          </CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.location'),
      dataIndex: 'city',
      key: 'city',
      render: (city: string) => city || '—',
    },
    {
      title: t('admin.experience'),
      dataIndex: 'experience',
      key: 'experience',
      render: (years: number) =>
        years ? t('admin.experienceYears', { count: years }) : '—',
    },
    {
      title: t('admin.applicationDate'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <AdminStatusBadge
          status={status}
          label={t(`admin.statuses.${status}`)}
        />
      ),
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      fixed: 'right',
      render: (_, vendor) =>
        isWaiting(vendor) ? (
          <Button
            type="primary"
            size="small"
            icon={<ShieldCheck size={14} />}
            onClick={() => openReview(vendor)}
          >
            {t('admin.review')}
          </Button>
        ) : (
          <Button
            size="small"
            icon={<FileText size={14} />}
            onClick={() => openReview(vendor)}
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
        title={t('admin.vendors')}
        lead={t('admin.vendorsLead')}
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <FilterGroup>
            {VENDOR_FILTERS.map(filter => (
              <FilterButton
                key={filter}
                type="button"
                $active={statusFilter === filter}
                aria-pressed={statusFilter === filter}
                onClick={() => setStatusFilter(filter)}
              >
                {t(`admin.vendorFilters.${filter}`)} ({counts[filter]})
              </FilterButton>
            ))}
          </FilterGroup>
          <ToolbarSearch>
            <CustomAntdSearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder={t('admin.vendorSearchPlaceholder')}
            />
          </ToolbarSearch>
        </AdminToolbarLeft>
        <AdminToolbarRight>
          <FilterSelect
            value={sortBy}
            onChange={setSortBy}
            label={t('admin.sortBy')}
            options={VENDOR_SORTS.map(value => ({
              value,
              label: t(`admin.vendorSorts.${value}`),
            }))}
          />
        </AdminToolbarRight>
      </AdminToolbar>

      <AdminDataTable
        rows={vendors}
        columns={columns}
        isFetching={isFetching}
        error={error}
        refetch={refetch}
        emptyText={t('admin.vendorsEmpty')}
        pagination={pagination}
      />

      {reviewTarget && (
        <VendorReview
          key={reviewTarget.id}
          vendor={reviewTarget}
          onClose={closeReview}
        />
      )}
    </>
  );
}
