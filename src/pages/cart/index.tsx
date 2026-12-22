import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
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
  LineImage,
  LineNoImage,
  LinePrice,
  Lines,
  LineTitle,
  Page,
  RemoveButton,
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
    <StoreLayout>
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
            action={
              <EmptyLink to={ROUTES.SHOP}>
                {t('storefront.cartEmptyAction')}
              </EmptyLink>
            }
          />
        ) : (
          <>
            <Layout>
              <Lines>
                {cart.lines.map(line => (
                  <LineCard key={line.serviceSlug}>
                    {line.image ? (
                      <LineImage src={line.image} alt="" loading="lazy" />
                    ) : (
                      <LineNoImage>{t('storefront.noPhoto')}</LineNoImage>
                    )}
                    <LineBody>
                      <LineTitle to={`/product/${line.serviceSlug}`}>
                        {line.service.title}
                      </LineTitle>
                      {line.addons?.map(addon => (
                        <LineExtra key={addon.addonId}>
                          + {addon.name} × {addon.quantity} ·{' '}
                          {formatPrice(addon.unitPrice * addon.quantity)}
                        </LineExtra>
                      ))}
                      {line.customization && (
                        <LineExtra>
                          {t('storefront.cartColours', {
                            name: line.customization.combinationName,
                          })}
                        </LineExtra>
                      )}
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

              <Summary>
                <SummaryTitle>{t('storefront.cartSummary')}</SummaryTitle>
                <SummaryRow $strong>
                  <span>{t('storefront.cartTotal')}</span>
                  <span>{formatPrice(cart.totals.subtotal)}</span>
                </SummaryRow>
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
            </Layout>

            <RecommendationStrip
              title={t('storefront.pdpRelated')}
              items={cart.recommendations}
            />
          </>
        )}
      </Page>
    </StoreLayout>
  );
}
