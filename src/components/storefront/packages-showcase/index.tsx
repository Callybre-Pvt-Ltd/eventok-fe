import { Button } from 'antd';
import { ArrowRight, Check, SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { FilterSelect } from '@/components/global/filter-select';
import { LoadingState } from '@/components/global/loading-state';
import {
  Section,
  SectionInner,
  SectionSubtitle,
  SectionTitle,
} from '@/components/storefront/shared/styled';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import { usePackagesShowcase } from './helper';
import {
  Body,
  Card,
  Description,
  Foot,
  Grid,
  Image,
  ImageFallback,
  ImageWrap,
  IncludeItem,
  IncludesList,
  MoreItems,
  Name,
  Price,
  PriceLabel,
  SavingsTag,
  Toolbar,
  VendorLine,
  ViewLabel,
} from './styled';

export function PackagesShowcase() {
  const { t } = useTranslation();
  const showcase = usePackagesShowcase();

  return (
    <Section>
      <SectionInner>
        <SectionTitle as="h1">{t('storefront.packagesTitle')}</SectionTitle>
        <SectionSubtitle>{t('storefront.packagesSubtitle')}</SectionSubtitle>

        {showcase.isLoading ? (
          <LoadingState />
        ) : showcase.isError ? (
          <ErrorState
            message={t('storefront.packagesFailed')}
            onRetry={showcase.retry}
          />
        ) : showcase.isEmpty ? (
          <EmptyState description={t('storefront.packagesEmpty')} />
        ) : (
          <>
            <Toolbar>
              <CustomAntdSearchInput
                value={showcase.query}
                onChange={showcase.setQuery}
                placeholder={t('storefront.packagesSearch')}
              />
              {showcase.providerOptions.length > 2 && (
                <FilterSelect
                  label={t('storefront.packagesByVendor')}
                  value={showcase.provider}
                  onChange={showcase.setProvider}
                  options={showcase.providerOptions}
                  searchable
                />
              )}
              <FilterSelect
                label={t('storefront.shopSortBy')}
                prefix={t('storefront.shopSortPrefix')}
                value={showcase.sort}
                onChange={showcase.setSort}
                options={showcase.sortOptions}
              />
            </Toolbar>
            <ChipGroup
              label={t('storefront.shopPriceRange')}
              options={showcase.budgetOptions}
              value={showcase.budgetId}
              onChange={showcase.setBudgetId}
            />

            {showcase.packages.length === 0 ? (
              <EmptyState
                icon={SearchX}
                description={t('storefront.packagesNoMatch')}
                action={
                  <Button type="primary" onClick={showcase.reset}>
                    {t('storefront.shopEmptyAction')}
                  </Button>
                }
              />
            ) : (
              <Grid>
                {showcase.packages.map(item => (
                  <Card key={item.id} to={`${ROUTES.PACKAGES}/${item.id}`}>
                    <ImageWrap>
                      {item.image ? (
                        <Image src={item.image} alt="" loading="lazy" />
                      ) : (
                        <ImageFallback>{t('storefront.noPhoto')}</ImageFallback>
                      )}
                      {item.savings > 0 && (
                        <SavingsTag>
                          {t('storefront.packagesSaving', {
                            amount: formatPrice(item.savings),
                          })}
                        </SavingsTag>
                      )}
                    </ImageWrap>
                    <Body>
                      <Name>{item.name}</Name>
                      {item.vendorName && (
                        <VendorLine>
                          {t('storefront.byVendor', { name: item.vendorName })}
                        </VendorLine>
                      )}
                      {item.shownTitles.length > 0 ? (
                        <IncludesList>
                          {item.shownTitles.map(title => (
                            <IncludeItem key={title}>
                              <Check size={14} aria-hidden="true" />
                              {title}
                            </IncludeItem>
                          ))}
                          {item.hiddenCount > 0 && (
                            <MoreItems>
                              {t('storefront.packagesMoreItems', {
                                count: item.hiddenCount,
                              })}
                            </MoreItems>
                          )}
                        </IncludesList>
                      ) : (
                        <Description>{item.description}</Description>
                      )}
                      <Foot>
                        <div>
                          <PriceLabel>
                            {t('storefront.packagePriceLabel')}
                          </PriceLabel>
                          <Price>{formatPrice(item.startingPrice)}</Price>
                        </div>
                        <ViewLabel aria-hidden="true">
                          {t('storefront.packagesView')}
                          <ArrowRight size={15} />
                        </ViewLabel>
                      </Foot>
                    </Body>
                  </Card>
                ))}
              </Grid>
            )}
          </>
        )}
      </SectionInner>
    </Section>
  );
}
