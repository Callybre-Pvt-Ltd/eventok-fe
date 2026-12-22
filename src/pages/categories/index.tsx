import { SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { CategoryCard } from '@/components/storefront/category-card';
import { CategoryGrid } from '@/components/storefront/category-card/styled';
import { StoreLayout } from '@/components/storefront/store-layout';
import { useCategoriesPage } from './helper';
import { Container, Lead, PageTitle, SearchRow, TitleBlock } from './styled';

export default function CategoriesPage() {
  const { t } = useTranslation();
  const page = useCategoriesPage();

  return (
    <StoreLayout>
      <Container>
        <TitleBlock>
          <PageTitle>{t('storefront.categoriesTitle')}</PageTitle>
          <Lead>{t('storefront.categoriesLead')}</Lead>
        </TitleBlock>

        {page.isLoading ? (
          <LoadingState />
        ) : page.isError ? (
          <ErrorState onRetry={page.retry} />
        ) : (
          <>
            <SearchRow>
              <CustomAntdSearchInput
                value={page.search}
                onChange={page.setSearch}
                placeholder={t('storefront.shopFilterCategoriesPlaceholder')}
              />
            </SearchRow>
            {page.categories.length === 0 ? (
              <EmptyState
                icon={SearchX}
                description={t('storefront.shopNoCategories')}
              />
            ) : (
              <CategoryGrid>
                {page.categories.map(category => (
                  <CategoryCard key={category.id} category={category} />
                ))}
              </CategoryGrid>
            )}
          </>
        )}
      </Container>
    </StoreLayout>
  );
}
