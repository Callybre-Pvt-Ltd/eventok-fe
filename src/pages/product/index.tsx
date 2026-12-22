import { Check, SearchX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { BookingCard } from '@/components/storefront/booking-card';
import { PdpAddons } from '@/components/storefront/pdp-addons';
import { PdpGallery } from '@/components/storefront/pdp-gallery';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { useProductPage } from './helper';
import {
  BackLink,
  BottomBar,
  BottomBarLabel,
  BottomBarPrice,
  BottomBookButton,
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
        </Page>
      </StoreLayout>
    );
  }

  return (
    <StoreLayout>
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
            <PdpGallery
              service={service}
              customization={page.customization}
              onChangeCustomization={page.setCustomization}
            />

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

          <BookingCard
            service={service}
            booking={booking}
            addons={page.selectedAddons}
            customization={page.customization}
          />
        </Layout>

        <RecommendationStrip
          title={t('storefront.pdpRelated')}
          items={page.recommendations}
        />

        <BottomBar>
          <div>
            <BottomBarLabel>{t('storefront.pdpTotalPrice')}</BottomBarLabel>
            <BottomBarPrice>{booking.total}</BottomBarPrice>
          </div>
          <BottomBookButton type="button" onClick={booking.book}>
            {t('storefront.bookNow')}
          </BottomBookButton>
        </BottomBar>
      </Page>
    </StoreLayout>
  );
}
