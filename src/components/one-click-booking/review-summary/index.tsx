import { Button } from 'antd';
import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Actions,
  Line,
  PanelTitle,
  SidePanel,
  Total,
  TotalBlock,
} from '@/components/one-click-booking/shared/styled';
import { ENV } from '@/config/env';
import type { ConsolidatedPreviewResponse } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import { Note } from './styled';

interface ReviewSummaryProps {
  /** Null until the vendors' calendars have been checked. */
  preview: ConsolidatedPreviewResponse | null;
  serviceCount: number;
  total: number;
  blocked: boolean;
  submitting: boolean;
  isSignedIn: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export function ReviewSummary({
  preview,
  serviceCount,
  total,
  blocked,
  submitting,
  isSignedIn,
  onBack,
  onSubmit,
}: ReviewSummaryProps) {
  const { t } = useTranslation();

  return (
    <SidePanel>
      <PanelTitle>{t('storefront.cartSummary')}</PanelTitle>
      <Line>
        <span>{t('planner.yourServices')}</span>
        <span>{serviceCount}</span>
      </Line>
      {preview && (
        <Line>
          <span>{t('planner.vendors')}</span>
          <span>{preview.vendor_partner_count}</span>
        </Line>
      )}
      <TotalBlock>
        <Line>
          <span>{t('storefront.cartTotal')}</span>
          <Total>
            {formatPrice(Number(preview?.estimated_total ?? total) || 0)}
          </Total>
        </Line>
        {ENV.paymentsEnabled && preview && (
          <>
            <Line>
              <span>{t('planner.bookingAmount')}</span>
              <span>{formatPrice(Number(preview.advance_amount) || 0)}</span>
            </Line>
            <Line>
              <span>{t('storefront.cartDueLater')}</span>
              <span>{formatPrice(Number(preview.balance_amount) || 0)}</span>
            </Line>
          </>
        )}
      </TotalBlock>
      <Actions>
        <Button
          type="primary"
          size="large"
          block
          disabled={blocked}
          loading={submitting}
          onClick={onSubmit}
        >
          {t(isSignedIn ? 'planner.send' : 'planner.signInToSend')}
        </Button>
        <Button size="large" block onClick={onBack}>
          {t('planner.backToServices')}
        </Button>
      </Actions>
      <Note>
        <ShieldCheck size={16} aria-hidden="true" />
        {t(
          ENV.paymentsEnabled
            ? 'storefront.checkoutPayLater'
            : 'storefront.noPaymentNow',
        )}
      </Note>
    </SidePanel>
  );
}
