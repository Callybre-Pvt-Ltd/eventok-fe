import { Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { ProductCard } from '@/components/storefront/product-card';
import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { ROUTES } from '@/constants/routes';
import { useWishlistPage } from './helper';
import { EmptyLink, Grid, Page, Title } from './styled';

export default function WishlistPage() {
  const { t } = useTranslation();
  const { services, savedIds, isLoading, isError, retry } = useWishlistPage();

  return (
    <StoreLayout>
      <Page>
        <Title>{t('storefront.wishlistTitle')}</Title>
        {isLoading ? (
          <LoadingState />
        ) : isError ? (
          <ErrorState message={t('storefront.catalogFailed')} onRetry={retry} />
        ) : services.length === 0 ? (
          <EmptyState
            icon={Heart}
            title={t('storefront.wishlistEmpty')}
            description={t('storefront.wishlistEmptyText')}
            action={
              <EmptyLink to={ROUTES.SHOP}>
                {t('storefront.cartEmptyAction')}
              </EmptyLink>
            }
          />
        ) : (
          <Grid>
            {services.map(service => (
              <ProductCard key={service.id} service={service} />
            ))}
          </Grid>
        )}

        <SuggestedServices exclude={savedIds} />
        <RecentlyViewed />
      </Page>
    </StoreLayout>
  );
}
