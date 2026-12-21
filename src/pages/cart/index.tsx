import { ArrowRight, Minus, Palette, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { StoreLayout } from '@/components/storefront/store-layout';
import { addonsSubtotal, formatPrice } from '@/utils/storefront/pricing';
import { useCartPage } from './helper';
import {
  CheckoutButton,
  ColorBadgeRow,
  CouponButton,
  CouponInput,
  CouponRow,
  Empty,
  EmptyLink,
  Layout,
  LineBody,
  LineCard,
  LineDetailsBox,
  LineFoot,
  LineImage,
  LineMeta,
  LinePrice,
  LineTitle,
  Lines,
  Page,
  Quantity,
  RemoveButton,
  SaveRow,
  StepButton,
  Stepper,
  Summary,
  SummaryRow,
  SummaryTitle,
  SwatchMini,
  Title,
} from './styled';

export default function CartPage() {
  const { t } = useTranslation();
  const cart = useCartPage();

  return (
    <StoreLayout>
      <Page>
        <Title>{t('storefront.cartTitle')}</Title>

        {cart.lines.length === 0 ? (
          <Empty>
            {t('storefront.cartEmpty')}
            <EmptyLink to={ROUTES.SHOP}>
              {t('storefront.cartEmptyAction')}
            </EmptyLink>
          </Empty>
        ) : (
          <Layout>
            <Lines>
              {cart.lines.map(line => {
                const lineExtraCost = addonsSubtotal(line.addons);
                const lineTotal =
                  line.service.price * line.quantity + lineExtraCost;
                const lineAdvance = Math.round(lineTotal * 0.2);
                const lineImg =
                  line.customization?.previewUrl || line.service.images[0];

                return (
                  <LineCard key={line.serviceSlug}>
                    <LineImage src={lineImg} alt={line.service.title} />
                    <LineBody>
                      <LineTitle to={`/product/${line.serviceSlug}`}>
                        {line.service.title}
                      </LineTitle>
                      <LineMeta>
                        {t('storefront.cartDueNow')}: {formatPrice(lineAdvance)}
                        {line.service.whatsIncluded.length > 0
                          ? ` · ${line.service.whatsIncluded.length} included items`
                          : ''}
                      </LineMeta>

                      {line.service.whatsIncluded.length > 0 ||
                      (line.addons && line.addons.length > 0) ||
                      line.customization ? (
                        <LineDetailsBox>
                          {line.service.whatsIncluded.length > 0 ? (
                            <div>
                              <strong>
                                Included in base package (
                                {line.service.whatsIncluded.length} items · ₹0
                                extra):
                              </strong>{' '}
                              {line.service.whatsIncluded
                                .map(
                                  item =>
                                    `${item.label}${
                                      item.quantity ? ` (${item.quantity})` : ''
                                    }`,
                                )
                                .join(' · ')}
                            </div>
                          ) : (
                            <div
                              style={{ color: 'var(--color-text-secondary)' }}
                            >
                              Included scope as listed in service description
                              (₹0 extra).
                            </div>
                          )}

                          {line.addons?.map(addon => (
                            <div key={addon.addonId}>
                              <strong>Optional Add-on (extra):</strong>{' '}
                              {addon.name} × {addon.quantity} (+
                              {formatPrice(addon.unitPrice * addon.quantity)})
                            </div>
                          ))}

                          {line.customization ? (
                            <ColorBadgeRow>
                              <Palette size={12} color="var(--color-primary)" />
                              <span>
                                Colour Preview:{' '}
                                <strong>
                                  {line.customization.combinationName}
                                </strong>
                              </span>
                              {(
                                line.customization.selections[0]?.colors ?? []
                              ).map(hex => (
                                <SwatchMini key={hex} $color={hex} />
                              ))}
                            </ColorBadgeRow>
                          ) : null}
                        </LineDetailsBox>
                      ) : null}

                      <LineFoot>
                        <Stepper>
                          <StepButton
                            type="button"
                            onClick={() =>
                              cart.basket.setQuantity(
                                line.serviceSlug,
                                line.quantity - 1,
                              )
                            }
                            aria-label={t('storefront.cartQuantity')}
                          >
                            <Minus size={14} />
                          </StepButton>
                          <Quantity>{line.quantity}</Quantity>
                          <StepButton
                            type="button"
                            onClick={() =>
                              cart.basket.setQuantity(
                                line.serviceSlug,
                                line.quantity + 1,
                              )
                            }
                            aria-label={t('storefront.cartQuantity')}
                          >
                            <Plus size={14} />
                          </StepButton>
                        </Stepper>
                        <LinePrice>{formatPrice(lineTotal)}</LinePrice>
                        <RemoveButton
                          type="button"
                          onClick={() =>
                            cart.basket.removeFromCart(line.serviceSlug)
                          }
                          aria-label={t('storefront.cartRemove')}
                        >
                          <Trash2 size={16} />
                        </RemoveButton>
                      </LineFoot>
                    </LineBody>
                  </LineCard>
                );
              })}
            </Lines>

            <Summary>
              <SummaryTitle>{t('storefront.cartSummary')}</SummaryTitle>
              <SummaryRow>
                <span>{t('storefront.cartSubtotal')}</span>
                <span>{formatPrice(cart.totals.subtotal)}</span>
              </SummaryRow>
              <SaveRow>
                <span>{t('storefront.cartSavings')}</span>
                <span>{formatPrice(cart.totals.savings)}</span>
              </SaveRow>
              <SummaryRow $strong>
                <span>{t('storefront.cartDueNow')}</span>
                <span>{formatPrice(cart.totals.dueNow)}</span>
              </SummaryRow>
              <SummaryRow>
                <span>{t('storefront.cartDueLater')}</span>
                <span>{formatPrice(cart.totals.dueLater)}</span>
              </SummaryRow>
              <CouponRow>
                <CouponInput
                  value={cart.coupon}
                  onChange={event => cart.setCoupon(event.target.value)}
                  placeholder={t('storefront.cartCoupon')}
                  aria-label={t('storefront.cartCoupon')}
                />
                <CouponButton type="button">
                  {t('storefront.cartApply')}
                </CouponButton>
              </CouponRow>
              <CheckoutButton to={ROUTES.CHECKOUT}>
                {t('storefront.cartCheckout')}
                <ArrowRight size={16} />
              </CheckoutButton>
            </Summary>
          </Layout>
        )}

        {cart.lines.length > 0 && cart.recommendations.length > 0 ? (
          <RecommendationStrip
            title="Pair With Your Order"
            subtitle="Complete your celebration with complementary items & extras tailored to your cart"
            items={cart.recommendations}
            showFilters
          />
        ) : null}
      </Page>
    </StoreLayout>
  );
}
