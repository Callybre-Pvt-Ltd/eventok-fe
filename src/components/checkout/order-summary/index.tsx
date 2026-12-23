import { ShieldCheck } from 'lucide-react';
import { Alert, Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { BookingSteps } from '@/components/storefront/booking-steps';
import { ENV } from '@/config/env';
import { formatPrice } from '@/utils/storefront/pricing';
import type { OrderSummaryProps } from './helper';
import {
  Extra,
  Line,
  LineGroup,
  Lines,
  Note,
  Side,
  SummaryCard,
  SummaryTitle,
  TotalLine,
} from './styled';

export function OrderSummary({
  lines,
  totals,
  failure,
  submitting,
  isSignedIn,
  onSubmit,
}: OrderSummaryProps) {
  const { t } = useTranslation();

  return (
    <Side>
      <SummaryCard>
        <SummaryTitle>{t('storefront.cartSummary')}</SummaryTitle>
        <Lines>
          {lines.map(line => (
            <LineGroup key={line.serviceSlug}>
              <Line>
                <span>{line.service.title}</span>
                <span>{formatPrice(line.service.price)}</span>
              </Line>
              {line.addons?.map(addon => (
                <Line key={addon.addonId}>
                  <Extra>
                    + {addon.name} × {addon.quantity}
                  </Extra>
                  <Extra>{formatPrice(addon.unitPrice * addon.quantity)}</Extra>
                </Line>
              ))}
            </LineGroup>
          ))}
        </Lines>
        <TotalLine>
          <span>{t('storefront.cartTotal')}</span>
          <span>{formatPrice(totals.subtotal)}</span>
        </TotalLine>
        {ENV.paymentsEnabled && (
          <>
            <Line>
              <span>{t('storefront.cartDueNow')}</span>
              <span>{formatPrice(totals.dueNow)}</span>
            </Line>
            <Line>
              <span>{t('storefront.cartDueLater')}</span>
              <span>{formatPrice(totals.dueLater)}</span>
            </Line>
          </>
        )}
        {failure && <Alert type="error" showIcon title={failure} />}
        <Button
          type="primary"
          size="large"
          block
          loading={submitting}
          onClick={onSubmit}
        >
          {isSignedIn
            ? t('storefront.checkoutSend')
            : t('storefront.checkoutSignInToBook')}
        </Button>
        <Note>
          <ShieldCheck size={16} aria-hidden="true" />
          {t(
            ENV.paymentsEnabled
              ? 'storefront.checkoutPayLater'
              : 'storefront.noPaymentNow',
          )}
        </Note>
      </SummaryCard>
      <BookingSteps />
    </Side>
  );
}
