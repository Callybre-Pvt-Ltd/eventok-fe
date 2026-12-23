import { Check, SearchX, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { BookingCard } from '@/components/storefront/booking-card';
import { BookingSteps } from '@/components/storefront/booking-steps';
import { PdpAddons } from '@/components/storefront/pdp-addons';
import { PdpGallery } from '@/components/storefront/pdp-gallery';
import { RecentlyViewed } from '@/components/storefront/recently-viewed';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { RelatedCategories } from '@/components/storefront/related-categories';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { ROUTES } from '@/constants/routes';
import { useProductPage } from './helper';
import {
  BackLink,
  BottomBar,
  BottomBarLabel,
  BottomBarPrice,
  BottomBookButton,
  BottomCartButton,
  Bullets,
  CategoryLink,
  Details,
  IncludedItem,
  IncludedList,
  IncludedQuantity,
  Layout,
  Page,
  SectionText,
  SectionTitle,
  Side,
  Title,
} from './styled';

export default function ProductPage() {
  const { t } = useTranslation();
  const page = useProductPage();
  const { service, booking } = page;

  if (!service) {
    return (
      <StoreLayout>
        <Page>
          {page.isLoading ? (
            <LoadingState />
          ) : page.isError ? (
            <ErrorState
              message={t('storefront.catalogFailed')}
              onRetry={page.retry}
            />
          ) : (
            <EmptyState
              icon={SearchX}
              title={t('storefront.pdpNotFound')}
              action={
                <BackLink to={ROUTES.SHOP}>
                  {t('storefront.pdpBackToShop')}
                </BackLink>
              }
            />
          )}
          {!page.isLoading && <SuggestedServices />}
        </Page>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout hasBottomBar>
      <Page>
        {service.tags[0] && (
          <CategoryLink>
            <Link
              to={
                service.categorySlug
                  ? `/category/${service.categorySlug}`
                  : ROUTES.SHOP
              }
            >
              {service.tags[0]}
            </Link>
          </CategoryLink>
        )}
        <Title>{service.title}</Title>

        <Layout>
          <div>
            <PdpGallery service={service} />

            {service.description && (
              <Details>
                <SectionTitle>{t('storefront.pdpAbout')}</SectionTitle>
                <SectionText>{service.description}</SectionText>
              </Details>
            )}

            {service.whatsIncluded.length > 0 && (
              <Details>
                <SectionTitle>{t('storefront.pdpTabIncluded')}</SectionTitle>
                <IncludedList>
                  {service.whatsIncluded.map((item, index) => (
                    <IncludedItem key={`${item.label}-${index}`}>
                      <Check size={16} aria-hidden="true" />
                      <span>
                        {item.label}
                        {item.quantity && (
                          <IncludedQuantity>
                            {' '}
                            · {item.quantity}
                          </IncludedQuantity>
                        )}
                      </span>
                    </IncludedItem>
                  ))}
                </IncludedList>
              </Details>
            )}

            <PdpAddons
              serviceId={service.id}
              selectedAddons={page.selectedAddons}
              onChangeAddons={page.setSelectedAddons}
            />

            {page.notes.map(note => (
              <Details key={note.titleKey}>
                <SectionTitle>{t(note.titleKey)}</SectionTitle>
                <Bullets>
                  {note.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </Bullets>
              </Details>
            ))}
          </div>

          <Side>
            <BookingCard
              service={service}
              booking={booking}
              addons={page.selectedAddons}
            />
            <BookingSteps />
          </Side>
        </Layout>

        <RecommendationStrip
          title={t('storefront.pdpSimilar')}
          subtitle={t('storefront.pdpSimilarText')}
          items={page.similar}
        />
        <RecommendationStrip
          title={t('storefront.pdpRelated')}
          subtitle={t('storefront.pdpRelatedText')}
          items={page.goesWell}
        />
        {page.needsIdeas && <SuggestedServices exclude={[service.id]} />}
        <RecentlyViewed exclude={service.id} />
        <RelatedCategories slug={service.categorySlug} />

        <BottomBar>
          <div>
            <BottomBarLabel>{t('storefront.pdpTotalPrice')}</BottomBarLabel>
            <BottomBarPrice>{booking.total}</BottomBarPrice>
          </div>
          <BottomCartButton
            type="button"
            onClick={booking.addToCart}
            aria-label={t(
              booking.isInCart
                ? 'storefront.pdpInCart'
                : 'storefront.pdpAddToCart',
            )}
          >
            {booking.isInCart ? (
              <Check size={20} aria-hidden="true" />
            ) : (
              <ShoppingBag size={20} aria-hidden="true" />
            )}
            {!booking.isInCart && t('storefront.add')}
          </BottomCartButton>
          <BottomBookButton type="button" onClick={booking.book}>
            {t('storefront.bookNow')}
          </BottomBookButton>
        </BottomBar>
      </Page>
    </StoreLayout>
  );
}
