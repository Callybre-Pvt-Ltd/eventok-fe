import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { BookingSteps } from '@/components/storefront/booking-steps';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { ServicePhoto } from '@/components/storefront/service-photo';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ENV } from '@/config/env';
import { ROUTES } from '@/constants/routes';
import { formatPrice } from '@/utils/storefront/pricing';
import { useCartPage } from './helper';
import {
  CheckoutButton,
  EmptyLink,
  Layout,
  LineBody,
  LineCard,
  LineExtra,
  LinePhoto,
  LinePrice,
  Lines,
  LineTitle,
  Page,
  RemoveButton,
  Side,
  Summary,
  SummaryNote,
  SummaryRow,
  SummaryTitle,
  Title,
} from './styled';

export default function CartPage() {
  const { t } = useTranslation();
  const cart = useCartPage();

  return (
    <StoreLayout explore={cart.needsIdeas ? 'services' : 'categories'}>
      <Page>
        <Title>{t('storefront.cartTitle')}</Title>

        {cart.isLoading ? (
          <LoadingState />
        ) : cart.isError ? (
          <ErrorState
            message={t('storefront.catalogFailed')}
            onRetry={cart.retry}
          />
        ) : cart.lines.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            title={t('storefront.cartEmpty')}
            description={t('storefront.cartEmptyText')}
            action={
              <EmptyLink to={ROUTES.SHOP}>
                {t('storefront.cartEmptyAction')}
              </EmptyLink>
            }
          />
        ) : (
          <Layout>
            <div>
              <Lines>
                {cart.lines.map(line => (
                  <LineCard key={line.serviceSlug}>
                    <LinePhoto>
                      <ServicePhoto
                        image={line.image}
                        categorySlug={line.service.categorySlug}
                        size="thumb"
                      />
                    </LinePhoto>
                    <LineBody>
                      <LineTitle to={`/product/${line.serviceSlug}`}>
                        {line.service.title}
                      </LineTitle>
                      <LineExtra>{line.details}</LineExtra>
                      {line.addons?.map(addon => (
                        <LineExtra key={addon.addonId}>
                          + {addon.name} × {addon.quantity} ·{' '}
                          {formatPrice(addon.unitPrice * addon.quantity)}
                        </LineExtra>
                      ))}
                      <LinePrice>{formatPrice(line.total)}</LinePrice>
                    </LineBody>
                    <RemoveButton
                      type="button"
                      onClick={() => cart.remove(line.serviceSlug)}
                      aria-label={t('storefront.cartRemoveNamed', {
                        name: line.service.title,
                      })}
                    >
                      <Trash2 size={17} />
                    </RemoveButton>
                  </LineCard>
                ))}
              </Lines>
              <RecommendationStrip
                title={t('storefront.pdpRelated')}
                subtitle={t('storefront.pdpRelatedText')}
                items={cart.recommendations}
              />
            </div>

            <Side>
              <Summary>
                <SummaryTitle>{t('storefront.cartSummary')}</SummaryTitle>
                <SummaryRow $strong>
                  <span>{t('storefront.cartTotal')}</span>
                  <span>{formatPrice(cart.totals.subtotal)}</span>
                </SummaryRow>
                {cart.eventDate && (
                  <SummaryRow>
                    <span>{t('storefront.cartEventDate')}</span>
                    <span>{cart.eventDate}</span>
                  </SummaryRow>
                )}
                {ENV.paymentsEnabled && (
                  <>
                    <SummaryRow>
                      <span>{t('storefront.cartDueNow')}</span>
                      <span>{formatPrice(cart.totals.dueNow)}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span>{t('storefront.cartDueLater')}</span>
                      <span>{formatPrice(cart.totals.dueLater)}</span>
                    </SummaryRow>
                  </>
                )}
                <CheckoutButton type="button" onClick={cart.checkout}>
                  {t('storefront.cartCheckout')}
                  <ArrowRight size={16} aria-hidden="true" />
                </CheckoutButton>
                {!ENV.paymentsEnabled && (
                  <SummaryNote>{t('storefront.noPaymentNow')}</SummaryNote>
                )}
              </Summary>
              <BookingSteps />
            </Side>
          </Layout>
        )}
      </Page>
    </StoreLayout>
  );
}
