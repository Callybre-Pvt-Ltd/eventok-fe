import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  Actions,
  Line,
  LineText,
  Muted,
  PanelTitle,
  SidePanel,
  Total,
  TotalBlock,
} from '@/components/one-click-booking/shared/styled';
import { ENV } from '@/config/env';
import type { OneClickSelection } from '@/types/one-click-booking';
import { selectionLineTotal } from '@/utils/one-click-booking/plan';
import { formatPrice } from '@/utils/storefront/pricing';

interface DetailsSummaryProps {
  selections: OneClickSelection[];
  packageName: string | null;
  total: number;
  advance: number;
  checking: boolean;
  onBack: () => void;
  onCheck: () => void;
}

export function DetailsSummary({
  selections,
  packageName,
  total,
  advance,
  checking,
  onBack,
  onCheck,
}: DetailsSummaryProps) {
  const { t } = useTranslation();

  return (
    <SidePanel>
      <PanelTitle>{packageName || t('planner.yourPlan')}</PanelTitle>
      {selections.map(item => (
        <Line key={item.key}>
          <LineText>
            {item.title}
            {item.addons.length > 0 && (
              <Muted>
                {t('planner.extrasChosen', { count: item.addons.length })}
              </Muted>
            )}
          </LineText>
          <span>{formatPrice(selectionLineTotal(item))}</span>
        </Line>
      ))}
      <TotalBlock>
        <Line>
          <span>{t('storefront.cartTotal')}</span>
          <Total>{formatPrice(total)}</Total>
        </Line>
        {ENV.paymentsEnabled && (
          <Line>
            <span>{t('planner.bookingAmount')}</span>
            <span>{formatPrice(advance)}</span>
          </Line>
        )}
      </TotalBlock>
      <Actions>
        <Button
          type="primary"
          size="large"
          block
          loading={checking}
          onClick={onCheck}
        >
          {t('planner.checkAvailability')}
        </Button>
        <Button size="large" block onClick={onBack}>
          {t('planner.backToServices')}
        </Button>
      </Actions>
    </SidePanel>
  );
}
