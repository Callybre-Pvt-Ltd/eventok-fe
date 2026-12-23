import { Button } from 'antd';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { AppPagination } from '@/components/global/app-pagination';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { ServiceDrawer } from '@/components/vendor/service-drawer';
import { ServiceList } from '@/components/vendor/service-list';
import { ROUTES } from '@/constants/routes';
import { ListingTips } from '@/components/vendor/listing-tips';
import { SERVICES_PAGE_SIZE, useVendorServices } from './helper';
import {
  CountText,
  FilterBar,
  FilterLeft,
  HeaderActions,
  HeaderLeft,
  HeaderSection,
  HeaderSubtitle,
  HeaderTitle,
  Page,
  SearchWrap,
  StatusFilterBtn,
  StatusPillGroup,
} from './styled';

export default function VendorServicesPage() {
  const { t } = useTranslation();
  const page = useVendorServices();

  if (page.isLoading) return <LoadingState />;
  if (page.isError) {
    return (
      <ErrorState
        message={t('vendor.servicesLoadError')}
        onRetry={page.refetch}
      />
    );
  }

  const addService = (
    <Link to={`${ROUTES.VENDOR_SERVICES}/new`}>
      <Button type="primary" size="large" icon={<Plus size={16} />}>
        {t('vendor.addService')}
      </Button>
    </Link>
  );

  return (
    <Page>
      <HeaderSection>
        <HeaderLeft>
          <HeaderTitle>{t('vendor.servicesTitle')}</HeaderTitle>
          <HeaderSubtitle>{t('vendor.servicesLead')}</HeaderSubtitle>
        </HeaderLeft>
        <HeaderActions>
          <Link to={ROUTES.VENDOR_PROFILE}>
            <Button size="large">{t('vendor.editBusinessProfile')}</Button>
          </Link>
          {page.total > 0 && addService}
        </HeaderActions>
      </HeaderSection>

      {page.total === 0 ? (
        <EmptyState
          title={t('vendor.noServicesTitle')}
          description={t('vendor.noServices')}
          action={addService}
        />
      ) : (
        <>
          <FilterBar>
            <FilterLeft>
              <SearchWrap>
                <CustomAntdSearchInput
                  value={page.search}
                  onChange={page.changeSearch}
                  placeholder={t('vendor.searchServices')}
                />
              </SearchWrap>
              <StatusPillGroup>
                {page.filters.map(filter => (
                  <StatusFilterBtn
                    key={filter.value}
                    type="button"
                    aria-pressed={page.status === filter.value}
                    $active={page.status === filter.value}
                    onClick={() => page.changeStatus(filter.value)}
                  >
                    {filter.label}
                  </StatusFilterBtn>
                ))}
              </StatusPillGroup>
            </FilterLeft>
            <CountText>
              {t('vendor.servicesShown', {
                shown: page.matching,
                total: page.total,
              })}
            </CountText>
          </FilterBar>

          {page.matching === 0 ? (
            <EmptyState
              title={t('vendor.noMatchingServices')}
              description={t('vendor.noMatchingServicesHint')}
              action={
                <Button onClick={page.resetFilters}>
                  {t('vendor.resetFilters')}
                </Button>
              }
            />
          ) : (
            <>
              <ServiceList
                services={page.services}
                categories={page.categories}
                liveLabel={page.liveLabel}
                actions={page.actions}
              />
              <AppPagination
                current={page.page}
                total={page.matching}
                pageSize={SERVICES_PAGE_SIZE}
                onChange={page.setPage}
              />
            </>
          )}
        </>
      )}

      <ServiceDrawer
        service={page.selected}
        liveLabel={page.liveLabel}
        onClose={page.closeDetails}
        onEdit={page.actions.edit}
      />
      <ListingTips />
    </Page>
  );
}
