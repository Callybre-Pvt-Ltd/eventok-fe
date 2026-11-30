import { CalendarDays, CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { BookingCard } from '@/components/storefront/booking-card';
import { PdpGallery } from '@/components/storefront/pdp-gallery';
import { PdpAddons } from '@/components/storefront/pdp-addons';
import { PdpTabs } from '@/components/storefront/pdp-tabs';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { StoreLayout } from '@/components/storefront/store-layout';
import { addonsSubtotal, formatPrice } from '@/utils/storefront/pricing';
import { useProductPage } from './helper';
import {
  BackLink,
  DescriptionCard,
  DescriptionText,
  DescriptionTitle,
  IncludedHighlightGrid,
  IncludedPill,
  IncludedPillLeft,
  IncludedQty,
  Layout,
  Loading,
  MobileStickyBar,
  NotFound,
  Page,
  StickyBookButton,
  StickyDeposit,
  StickyPriceAmount,
  StickyPriceBlock,
  StickyPriceLabel,
  Title,
} from './styled';

export default function ProductPage() {
  const { t } = useTranslation();
  const {
    service,
    recommendations,
    isLoading,
    selectedAddons,
    setSelectedAddons,
    customization,
    setCustomization,
  } = useProductPage();

  const scrollToBooking = () => {
    const el = document.getElementById('booking-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  if (!service) {
    return (
      <StoreLayout>
        <Page>
          {isLoading ? (
            <Loading>{t('common.loading')}</Loading>
          ) : (
            <NotFound>
              {t('storefront.pdpNotFound')}
              <BackLink to={ROUTES.SHOP}>
                {t('storefront.pdpBackToShop')}
              </BackLink>
            </NotFound>
          )}
        </Page>
      </StoreLayout>
    );
  }

  const totalPrice = service.price + addonsSubtotal(selectedAddons);
  const advanceAmount = Math.max(19, Math.round(totalPrice * 0.2));

  return (
    <StoreLayout>
      <Page>
        <Layout>
          <div>
            <Title>{service.title}</Title>
            <PdpGallery
              service={service}
              customization={customization}
              onChangeCustomization={setCustomization}
            />

            <DescriptionCard>
              <DescriptionTitle>{t('storefront.pdpAbout')}</DescriptionTitle>
              <DescriptionText>{service.description}</DescriptionText>

              {service.whatsIncluded.length > 0 ? (
                <IncludedHighlightGrid>
                  {service.whatsIncluded.map((item, idx) => (
                    <IncludedPill key={`${item.label}-${idx}`}>
                      <IncludedPillLeft>
                        <CheckCircle2
                          size={14}
                          color="#16a34a"
                          style={{ flexShrink: 0 }}
                        />
                        <span>{item.label}</span>
                      </IncludedPillLeft>
                      {item.quantity ? (
                        <IncludedQty>{item.quantity}</IncludedQty>
                      ) : null}
                    </IncludedPill>
                  ))}
                </IncludedHighlightGrid>
              ) : null}
            </DescriptionCard>

            <PdpTabs service={service} />

            <PdpAddons
              serviceId={service.id}
              selectedAddons={selectedAddons}
              onChangeAddons={setSelectedAddons}
            />

            <RecommendationStrip
              title={t('storefront.pdpRelated')}
              subtitle={t('storefront.pdpRelatedSubtitle')}
              items={recommendations}
            />
          </div>

          <div id="booking-section">
            <BookingCard
              service={service}
              selectedAddons={selectedAddons}
              customization={customization}
              recommendations={recommendations}
            />
          </div>
        </Layout>

        {/* Mobile-only sticky bottom booking action bar */}
        <MobileStickyBar>
          <StickyPriceBlock>
            <StickyPriceLabel>{t('storefront.pdpTotalPrice')}</StickyPriceLabel>
            <StickyPriceAmount>{formatPrice(totalPrice)}</StickyPriceAmount>
            <StickyDeposit>
              {t('storefront.pdpBookingAmountHint', {
                amount: formatPrice(advanceAmount),
              })}
            </StickyDeposit>
          </StickyPriceBlock>
          <StickyBookButton type="button" onClick={scrollToBooking}>
            <CalendarDays size={18} />
            <span>{t('storefront.bookNow')}</span>
          </StickyBookButton>
        </MobileStickyBar>
      </Page>
    </StoreLayout>
  );
}
