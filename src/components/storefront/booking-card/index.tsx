import { Palette, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type {
  CartAddonSelection,
  CatalogService,
  ImageCustomizationSelection,
} from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import type { ServiceBooking } from './helper';
import {
  Card,
  ColourName,
  Label,
  Note,
  Price,
  PrimaryButton,
  Row,
  Rows,
  SecondaryButton,
  Swatch,
} from './styled';

interface BookingCardProps {
  service: CatalogService;
  booking: ServiceBooking;
  addons: CartAddonSelection[];
  customization?: ImageCustomizationSelection;
}

export function BookingCard({
  service,
  booking,
  addons,
  customization,
}: BookingCardProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <div>
        <Label>{t('storefront.pdpTotalPrice')}</Label>
        <Price>{booking.total}</Price>
      </div>

      {(addons.length > 0 || customization) && (
        <Rows>
          {addons.length > 0 && (
            <Row>
              <span>{t('storefront.pdpBasePrice')}</span>
              <span>{formatPrice(service.price)}</span>
            </Row>
          )}
          {addons.map(addon => (
            <Row key={addon.addonId}>
              <span>
                {addon.name} × {addon.quantity}
              </span>
              <span>{formatPrice(addon.unitPrice * addon.quantity)}</span>
            </Row>
          ))}
          {customization && (
            <Row>
              <ColourName>
                <Palette size={14} aria-hidden="true" />
                {customization.combinationName}
              </ColourName>
              <span>
                {(customization.selections[0]?.colors ?? []).map(colour => (
                  <Swatch key={colour} $color={colour} />
                ))}
              </span>
            </Row>
          )}
        </Rows>
      )}

      <PrimaryButton type="button" onClick={booking.book}>
        {t('storefront.bookNow')}
      </PrimaryButton>
      <SecondaryButton type="button" onClick={booking.addToCart}>
        {t('storefront.pdpAddToCart')}
      </SecondaryButton>

      <Note>
        <ShieldCheck size={16} aria-hidden="true" />
        {booking.bookingAmount
          ? t('storefront.pdpBookingAmountHint', {
              amount: booking.bookingAmount,
            })
          : t('storefront.noPaymentNow')}
      </Note>
    </Card>
  );
}
