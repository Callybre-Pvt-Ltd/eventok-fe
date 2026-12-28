import { useTranslation } from 'react-i18next';
import { ENV } from '@/config/env';
import {
  ADVANCE_PERCENT,
  COMMISSION_PERCENT,
} from '@/constants/vendor-services';
import { formatPrice } from '@/utils/storefront/pricing';
import type { PriceBreakdownValues } from '@/utils/vendor-services';
import {
  EstimateNote,
  PricePanel,
  PriceRow,
  PriceRowLabel,
  PriceRowValue,
} from './styled';

interface PriceBreakdownProps {
  pricing: PriceBreakdownValues;
  note?: string;
}

export function PriceBreakdown({ pricing, note }: PriceBreakdownProps) {
  const { t } = useTranslation();

  return (
    <PricePanel>
      <PriceRow>
        <PriceRowLabel>{t('vendor.wizard_yourPrice')}</PriceRowLabel>
        <PriceRowValue>{formatPrice(pricing.base)}</PriceRowValue>
      </PriceRow>
      <PriceRow>
        <PriceRowLabel>
          {t('vendor.commission', { percent: COMMISSION_PERCENT })}
        </PriceRowLabel>
        <PriceRowValue>+ {formatPrice(pricing.commission)}</PriceRowValue>
      </PriceRow>
      <PriceRow $final>
        <PriceRowLabel>{t('vendor.customerPrice')}</PriceRowLabel>
        <PriceRowValue $accent>
          {formatPrice(pricing.customerTotal)}
        </PriceRowValue>
      </PriceRow>
      {ENV.paymentsEnabled && (
        <>
          <PriceRow>
            <PriceRowLabel>
              {t('vendor.wizard_advance', { percent: ADVANCE_PERCENT })}
            </PriceRowLabel>
            <PriceRowValue>{formatPrice(pricing.advance)}</PriceRowValue>
          </PriceRow>
          <PriceRow>
            <PriceRowLabel>{t('vendor.wizard_remaining')}</PriceRowLabel>
            <PriceRowValue>{formatPrice(pricing.remaining)}</PriceRowValue>
          </PriceRow>
        </>
      )}
      {note && <EstimateNote>{note}</EstimateNote>}
    </PricePanel>
  );
}
