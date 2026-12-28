import { Check, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CartAddonSelection, CatalogService } from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import type { ServiceBooking } from './helper';
import {
  Card,
  Label,
  Note,
  Price,
  PrimaryButton,
  Row,
  Rows,
  SecondaryButton,
} from './styled';

interface BookingCardProps {
  service: CatalogService;
  booking: ServiceBooking;
  addons: CartAddonSelection[];
}

export function BookingCard({ service, booking, addons }: BookingCardProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <div>
        <Label>{t('storefront.pdpTotalPrice')}</Label>
        <Price>{booking.total}</Price>
      </div>

      {addons.length > 0 && (
        <Rows>
          <Row>
            <span>{t('storefront.pdpBasePrice')}</span>
            <span>{formatPrice(service.price)}</span>
          </Row>
          {addons.map(addon => (
            <Row key={addon.addonId}>
              <span>
                {addon.name} × {addon.quantity}
              </span>
              <span>{formatPrice(addon.unitPrice * addon.quantity)}</span>
            </Row>
          ))}
        </Rows>
      )}

      <PrimaryButton type="button" onClick={booking.book}>
        {t('storefront.bookNow')}
      </PrimaryButton>
      <SecondaryButton type="button" onClick={booking.addToCart}>
        {booking.isInCart && <Check size={16} aria-hidden="true" />}
        {t(
          booking.isInCart ? 'storefront.pdpInCart' : 'storefront.pdpAddToCart',
        )}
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
