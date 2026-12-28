import { Badge, Button, Drawer } from 'antd';
import { ChevronRight, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { FilterSelect } from '@/components/global/filter-select';
import { FiltersPanel } from '@/components/storefront/filters-panel';
import { LinkTile } from '@/components/storefront/link-tile';
import { ProductCard } from '@/components/storefront/product-card';
import { GuideArticle } from '@/components/storefront/guide-article';
import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { RelatedCategories } from '@/components/storefront/related-categories';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { ROUTES } from '@/constants/routes';
import { useShopPage } from './helper';
import {
  ActiveFilterChip,
  ActiveFiltersWrap,
  Breadcrumbs,
  ClearAllBtn,
  ClosestNote,
  Crumb,
  CrumbCurrent,
  DrawerActions,
  FiltersButton,
  FiltersColumn,
  Grid,
  GuideTitle,
  Layout,
  Page,
  PageTitle,
  Results,
  ResultsCount,
  ShowMoreRow,
  SkeletonCard,
  TitleRow,
  Toolbar,
} from './styled';

export default function ShopPage() {
  const { t } = useTranslation();
  const shop = useShopPage();
  const filters = (
    <FiltersPanel
      minPrice={shop.minPrice}
      maxPrice={shop.maxPrice}
      selectedTags={shop.selectedTags}
      eventType={shop.eventType}
      onPriceRangeChange={shop.setPriceRange}
      onTagToggle={shop.toggleTag}
    />
  );

  return (
    <StoreLayout explore="none">
      <Page>
        <Breadcrumbs aria-label={t('storefront.breadcrumb')}>
          <Crumb to={ROUTES.HOME}>{t('storefront.shopBreadcrumbHome')}</Crumb>
          <ChevronRight size={14} aria-hidden="true" />
          {shop.category ? (
            <>
              <Crumb to={ROUTES.SHOP}>
                {t('storefront.shopBreadcrumbShop')}
              </Crumb>
              <ChevronRight size={14} aria-hidden="true" />
              <CrumbCurrent>{shop.category.name}</CrumbCurrent>
            </>
          ) : (
            <CrumbCurrent>{t('storefront.shopBreadcrumbShop')}</CrumbCurrent>
          )}
        </Breadcrumbs>

        <TitleRow>
          <PageTitle>
            {shop.category?.name ?? t('storefront.navAllServices')}
          </PageTitle>
          {!shop.isLoading && !shop.isError && (
            <ResultsCount aria-live="polite">
              {t('storefront.shopResults', { count: shop.services.length })}
            </ResultsCount>
          )}
        </TitleRow>

        <Layout>
          <FiltersColumn aria-label={t('storefront.shopFilters')}>
            {filters}
          </FiltersColumn>

          <Results>
            <Toolbar>
              <CustomAntdSearchInput
                value={shop.search}
                onChange={shop.setSearch}
                placeholder={t('storefront.shopSearchPlaceholder')}
              />
              <FiltersButton>
                <Badge count={shop.panelFilterCount} size="small">
                  <Button
                    icon={<SlidersHorizontal size={16} />}
                    onClick={shop.openFilters}
                  >
                    {t('storefront.shopOpenFilters')}
                  </Button>
                </Badge>
              </FiltersButton>
              <FilterSelect
                label={t('storefront.shopSortBy')}
                prefix={t('storefront.shopSortPrefix')}
                value={shop.sort}
                onChange={shop.setSort}
                options={shop.sortOptions}
              />
            </Toolbar>

            <ChipGroup
              label={t('storefront.shopEventType')}
              options={shop.eventTypeOptions}
              value={shop.eventType}
              onChange={shop.setEventType}
            />

            {shop.activeFilters.length > 0 && (
              <ActiveFiltersWrap>
                {shop.activeFilters.map(chip => (
                  <ActiveFilterChip
                    key={chip.key}
                    type="button"
                    $active
                    onClick={chip.onRemove}
                    aria-label={t('storefront.shopRemoveFilter', {
                      name: chip.label,
                    })}
                  >
                    {chip.label}
                    <X size={14} aria-hidden="true" />
                  </ActiveFilterChip>
                ))}
                <ClearAllBtn type="button" onClick={shop.reset}>
                  {t('storefront.shopReset')}
                </ClearAllBtn>
              </ActiveFiltersWrap>
            )}

            {shop.isClosestMatch && (
              <ClosestNote role="status">
                {t('storefront.shopClosest', { term: shop.search.trim() })}
              </ClosestNote>
            )}

            {shop.isLoading ? (
              <Grid aria-busy="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </Grid>
            ) : shop.isError ? (
              <ErrorState
                message={t('storefront.catalogFailed')}
                onRetry={shop.retry}
              />
            ) : shop.services.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title={t('storefront.shopEmptyTitle')}
                description={t('storefront.shopEmpty')}
                action={
                  <Button type="primary" onClick={shop.reset}>
                    {t('storefront.shopEmptyAction')}
                  </Button>
                }
              />
            ) : (
              <>
                <Grid $updating={shop.isUpdating}>
                  {shop.visibleServices.map(service => (
                    <ProductCard key={service.id} service={service} />
                  ))}
                  {!shop.hasMore && (
                    <LinkTile
                      to={ROUTES.ONE_CLICK_BOOKING}
                      title={t('storefront.planCardCta')}
                      text={t('storefront.planTileText')}
                    />
                  )}
                </Grid>
                {shop.hasMore && (
                  <ShowMoreRow>
                    <Button size="large" onClick={shop.showMore}>
                      {t('storefront.shopShowMore')}
                    </Button>
                  </ShowMoreRow>
                )}
              </>
            )}

            {shop.needsIdeas && <SuggestedServices exclude={shop.shownIds} />}
            <RecentlyViewed />
          </Results>
        </Layout>

        <RelatedCategories slug={shop.category?.slug} />
        {shop.category && (
          <GuideArticle name={shop.category.slug}>
            <GuideTitle>
              {t('storefront.guideTitle', { category: shop.category.name })}
            </GuideTitle>
          </GuideArticle>
        )}

        <Drawer
          title={t('storefront.shopFilters')}
          placement="bottom"
          size="80dvh"
          open={shop.filtersOpen}
          onClose={shop.closeFilters}
          footer={
            <DrawerActions>
              <Button onClick={shop.reset}>{t('storefront.shopReset')}</Button>
              <Button type="primary" onClick={shop.closeFilters}>
                {t('storefront.shopShowResults', {
                  count: shop.services.length,
                })}
              </Button>
            </DrawerActions>
          }
        >
          {filters}
        </Drawer>
      </Page>
    </StoreLayout>
  );
}
