import { Button, Modal } from 'antd';
import {
  CalendarDays,
  Check,
  MessageCircle,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import type {
  CartAddonSelection,
  CatalogService,
  ImageCustomizationSelection,
  RecommendationItem,
} from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import { useBookingCard } from './helper';
import {
  Callout,
  CalloutText,
  CalloutTitle,
  Card,
  IncludedSummaryBox,
  IncludedSummaryHead,
  Label,
  Option,
  OptionHint,
  OptionText,
  OptionTitle,
  PartnerNote,
  Price,
  PrimaryButton,
  Radio,
  SecondaryButton,
  SelectionBox,
  SelectionRow,
  SwatchDot,
  SwatchGroup,
  TrustItem,
  TrustRow,
  UpsellAddonRow,
  UpsellAddonSection,
  UpsellAddonTitle,
  UpsellFooterWrap,
  UpsellTotalsText,
  WhatsAppButton,
} from './styled';

interface BookingCardProps {
  service: CatalogService;
  selectedAddons?: CartAddonSelection[];
  onChangeAddons?: (next: CartAddonSelection[]) => void;
  customization?: ImageCustomizationSelection;
  recommendations?: RecommendationItem[];
}

export function BookingCard({
  service,
  selectedAddons = [],
  onChangeAddons,
  customization,
  recommendations = [],
}: BookingCardProps) {
  const { t } = useTranslation();
  const card = useBookingCard(
    service,
    selectedAddons,
    customization,
    recommendations,
    onChangeAddons,
  );

  return (
    <Card>
      <div>
        <Label>{t('storefront.pdpTotalPrice')}</Label>
        <Price>{card.price}</Price>
        {card.addonsTotal > 0 ? (
          <div
            style={{
              fontSize: '0.75rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            Base {card.basePrice} + Add-ons {card.addonsPrice}
          </div>
        ) : null}
      </div>

      {service.whatsIncluded.length > 0 ? (
        <IncludedSummaryBox>
          <IncludedSummaryHead>
            <span>Included with booking ({service.whatsIncluded.length})</span>
            <span>₹0 extra</span>
          </IncludedSummaryHead>
          {service.whatsIncluded.map((item, idx) => (
            <SelectionRow key={`${item.label}-${idx}`}>
              <span
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <Check size={11} color="#16a34a" style={{ flexShrink: 0 }} />
                <span>{item.label}</span>
              </span>
              {item.quantity ? (
                <span
                  style={{
                    color: 'var(--color-text-secondary)',
                    fontWeight: 600,
                  }}
                >
                  {item.quantity}
                </span>
              ) : null}
            </SelectionRow>
          ))}
        </IncludedSummaryBox>
      ) : (
        <IncludedSummaryBox>
          <IncludedSummaryHead>
            <span>Base service package</span>
            <span>All standard inclusions</span>
          </IncludedSummaryHead>
          <span style={{ color: 'var(--color-text-secondary)' }}>
            Refer to description above for full setup scope.
          </span>
        </IncludedSummaryBox>
      )}

      {selectedAddons.length > 0 || customization ? (
        <SelectionBox>
          {selectedAddons.length > 0 ? (
            <div
              style={{
                fontWeight: 800,
                fontSize: '0.6875rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--color-text-secondary)',
              }}
            >
              Optional paid add-ons
            </div>
          ) : null}
          {selectedAddons.map(addon => (
            <SelectionRow key={addon.addonId}>
              <span>
                + {addon.name} × {addon.quantity}
              </span>
              <strong>{formatPrice(addon.unitPrice * addon.quantity)}</strong>
            </SelectionRow>
          ))}
          {customization ? (
            <SelectionRow>
              <span
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                <Palette size={12} /> {customization.combinationName}
              </span>
              <SwatchGroup>
                {(customization.selections[0]?.colors ?? []).map(hex => (
                  <SwatchDot key={hex} $color={hex} />
                ))}
              </SwatchGroup>
            </SelectionRow>
          ) : null}
        </SelectionBox>
      ) : null}

      <Label>{t('storefront.pdpPaymentMethod')}</Label>

      <Option
        type="button"
        $active={card.mode === 'booking'}
        onClick={() => card.setMode('booking')}
      >
        <Radio $active={card.mode === 'booking'} />
        <OptionText>
          <OptionTitle>{t('storefront.pdpBookingAmount')}</OptionTitle>
          <OptionHint>
            {t('storefront.pdpBookingAmountHint', {
              amount: card.bookingAmount,
            })}
          </OptionHint>
        </OptionText>
      </Option>

      <Option
        type="button"
        $active={card.mode === 'full'}
        onClick={() => card.setMode('full')}
      >
        <Radio $active={card.mode === 'full'} />
        <OptionText>
          <OptionTitle>{t('storefront.pdpFullPayment')}</OptionTitle>
          <OptionHint>{t('storefront.pdpFullPaymentHint')}</OptionHint>
        </OptionText>
      </Option>

      <Callout>
        <CalloutTitle>{t('storefront.pdpWhyBookingTitle')}</CalloutTitle>
        <CalloutText>{t('storefront.pdpWhyBookingCopy')}</CalloutText>
      </Callout>

      <PrimaryButton type="button" onClick={card.book}>
        <CalendarDays size={16} />
        {t('storefront.bookNow')}
      </PrimaryButton>

      <SecondaryButton type="button" onClick={card.addOnly}>
        <ShoppingBag size={16} />
        {t('storefront.pdpAddToCart')}
      </SecondaryButton>

      <WhatsAppButton type="button">
        <MessageCircle size={16} />
        {t('storefront.pdpAskQuery')}
      </WhatsAppButton>

      <TrustRow>
        <TrustItem>
          <ShieldCheck size={16} />
          {t('storefront.pdpTrustSecure')}
        </TrustItem>
        <TrustItem>
          <Sparkles size={16} />
          {t('storefront.pdpTrustVerified')}
        </TrustItem>
        <TrustItem>
          <Zap size={16} />
          {t('storefront.pdpTrustRefund')}
        </TrustItem>
      </TrustRow>

      <PartnerNote>{t('storefront.pdpPartnerNote')}</PartnerNote>

      <Modal
        open={Boolean(card.upsellDestination)}
        onCancel={card.closeUpsell}
        width={820}
        title="Make Your Event Even Better ✨"
        footer={
          <UpsellFooterWrap>
            <UpsellTotalsText>
              <strong>{card.cartItemCount}</strong> service(s) in cart · Base +
              selected extras: <strong>{card.price}</strong>
            </UpsellTotalsText>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button onClick={card.closeUpsell}>Keep Editing</Button>
              <Button type="primary" onClick={card.continueFromUpsell}>
                Continue to Booking
              </Button>
            </div>
          </UpsellFooterWrap>
        }
      >
        <p
          style={{
            margin: '0 0 0.75rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          Added <strong>{service.title}</strong> to your cart! Customers booking
          this setup frequently pair it with these complementary extras:
        </p>

        {card.upsellAddons.length > 0 ? (
          <UpsellAddonSection>
            <UpsellAddonTitle>
              Same Provider Optional Add-ons (0% Commission)
            </UpsellAddonTitle>
            {card.upsellAddons.map(addon => {
              const picked = card.selectedAddons.some(
                a => a.addonId === addon.id,
              );
              const addonPrice = formatPrice(Number(addon.price) || 0);
              return (
                <UpsellAddonRow key={addon.id}>
                  <div>
                    <strong>{addon.name}</strong>
                    {addon.description ? (
                      <div style={{ color: 'var(--color-text-secondary)' }}>
                        {addon.description}
                      </div>
                    ) : null}
                  </div>
                  <div
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <strong>+ {addonPrice}</strong>
                    <Button
                      size="small"
                      type={picked ? 'default' : 'primary'}
                      onClick={() => card.toggleUpsellAddon(addon)}
                    >
                      {picked ? '✓ Added' : '+ Add'}
                    </Button>
                  </div>
                </UpsellAddonRow>
              );
            })}
          </UpsellAddonSection>
        ) : null}

        <RecommendationStrip
          title={
            card.upsellRecs.length > 0
              ? 'Recommended Complementary Services'
              : ''
          }
          items={card.upsellRecs}
          compact
        />
      </Modal>
    </Card>
  );
}
