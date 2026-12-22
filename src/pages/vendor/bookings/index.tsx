import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { AppPagination } from '@/components/global/app-pagination';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { VendorBookingDrawer } from '@/components/vendor/booking-drawer';
import { VendorBookingList } from '@/components/vendor/booking-list';
import { VendorBookingRejectModal } from '@/components/vendor/booking-reject-modal';
import {
  VENDOR_STATUS_FILTERS,
  vendorStatusLabelKey,
} from '@/utils/vendor-bookings';
import { useVendorBookings, VENDOR_BOOKINGS_PAGE_SIZE } from './helper';
import {
  FilterBar,
  FilterLeft,
  HeaderWrap,
  PageSubtitle,
  PageTitle,
  SearchInputWrap,
  StatusFilterWrap,
} from './styled';

export default function VendorBookingsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const page = useVendorBookings();

  if (page.isLoading) return <LoadingState />;
  if (page.isError) {
    return (
      <ErrorState
        message={t('vendor.loadBookingsError')}
        onRetry={page.refetch}
      />
    );
  }

  return (
    <>
      <HeaderWrap>
        <PageTitle $palette={palette}>{t('vendor.bookingsTitle')}</PageTitle>
        <PageSubtitle>{t('vendor.bookingsSubtitle')}</PageSubtitle>
      </HeaderWrap>

      <FilterBar>
        <FilterLeft>
          <SearchInputWrap>
            <CustomAntdSearchInput
              value={page.search}
              onChange={page.changeSearch}
              placeholder={t('vendor.searchBookings')}
            />
          </SearchInputWrap>
          <StatusFilterWrap>
            <Select
              value={page.statusFilter}
              onChange={page.changeStatusFilter}
              size="large"
              options={VENDOR_STATUS_FILTERS.map(status => ({
                value: status,
                label:
                  status === 'all'
                    ? t('vendor.filterAll')
                    : t(vendorStatusLabelKey(status)),
              }))}
            />
          </StatusFilterWrap>
        </FilterLeft>
      </FilterBar>

      {page.total === 0 ? (
        <EmptyState
          description={
            page.hasBookings
              ? t('vendor.noMatchingBookings')
              : t('vendor.noBookings')
          }
        />
      ) : (
        <>
          <VendorBookingList
            bookings={page.bookings}
            handlers={page.actions}
            onOpen={page.openDetails}
          />
          <AppPagination
            current={page.page}
            total={page.total}
            pageSize={VENDOR_BOOKINGS_PAGE_SIZE}
            onChange={page.setPage}
          />
        </>
      )}

      <VendorBookingDrawer
        booking={page.selected}
        handlers={page.actions}
        onClose={page.closeDetails}
      />
      <VendorBookingRejectModal
        key={page.rejectTarget?.id}
        booking={page.rejectTarget}
        loading={page.actions.pendingKind === 'reject'}
        onClose={page.closeReject}
        onConfirm={page.confirmReject}
      />
    </>
  );
}
