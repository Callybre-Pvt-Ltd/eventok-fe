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
  preview: ConsolidatedPreviewResponse;
  blocked: boolean;
  submitting: boolean;
  isSignedIn: boolean;
  onBack: () => void;
  onSubmit: () => void;
}

export function ReviewSummary({
  preview,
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
        <span>{t('planner.stepServices')}</span>
        <span>{preview.items.length}</span>
      </Line>
      <Line>
        <span>{t('planner.vendors')}</span>
        <span>{preview.vendor_partner_count}</span>
      </Line>
      <TotalBlock>
        <Line>
          <span>{t('storefront.cartTotal')}</span>
          <Total>{formatPrice(Number(preview.estimated_total) || 0)}</Total>
        </Line>
        {ENV.paymentsEnabled && (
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
          {t(
            isSignedIn
              ? 'storefront.checkoutSend'
              : 'storefront.checkoutSignInToBook',
          )}
        </Button>
        <Button size="large" block onClick={onBack}>
          {t('planner.editDetails')}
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
