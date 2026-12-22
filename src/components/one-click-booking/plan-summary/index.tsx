import { Button, Input, Progress } from 'antd';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FormField } from '@/components/checkout/form-field';
import {
  Line,
  LineText,
  Muted,
  PanelTitle,
  SidePanel,
  Total,
  TotalBlock,
} from '@/components/one-click-booking/shared/styled';
import { ENV } from '@/config/env';
import {
  parseAmount,
  selectionLineTotal,
} from '@/utils/one-click-booking/plan';
import { formatPrice } from '@/utils/storefront/pricing';
import { budgetProgress, type PlanSummaryProps } from './helper';
import { Items, PriceCell, RemoveButton } from './styled';

export function PlanSummary({
  selections,
  total,
  advance,
  budget,
  onUpdateDetail,
  onRemove,
  onContinue,
}: PlanSummaryProps) {
  const { t } = useTranslation();
  const progress = budgetProgress(total, budget);

  return (
    <SidePanel>
      <PanelTitle>{t('planner.yourPlan')}</PanelTitle>

      {selections.length === 0 ? (
        <Muted>{t('planner.planEmpty')}</Muted>
      ) : (
        <Items>
          {selections.map(item => (
            <li key={item.key}>
              <Line>
                <LineText>
                  {item.title}
                  {item.addons.length > 0 && (
                    <Muted>
                      {t('planner.extrasChosen', { count: item.addons.length })}
                    </Muted>
                  )}
                </LineText>
                <PriceCell>
                  {formatPrice(selectionLineTotal(item))}
                  <RemoveButton
                    type="button"
                    aria-label={t('planner.removeNamed', { name: item.title })}
                    onClick={() => onRemove(item.key)}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </RemoveButton>
                </PriceCell>
              </Line>
            </li>
          ))}
        </Items>
      )}

      <FormField
        label={t('planner.budget')}
        optionalLabel={t('storefront.optional')}
        htmlFor="planner-budget"
      >
        <Input
          id="planner-budget"
          type="number"
          min={0}
          step={5000}
          prefix="₹"
          value={budget ?? ''}
          onChange={event =>
            onUpdateDetail('budget', parseAmount(event.target.value, 0))
          }
        />
        {progress && (
          <>
            <Progress
              percent={progress.percent}
              status={progress.over ? 'exception' : 'normal'}
              showInfo={false}
            />
            <Muted>
              {t(progress.over ? 'planner.budgetOver' : 'planner.budgetLeft', {
                amount: formatPrice(progress.gap),
              })}
            </Muted>
          </>
        )}
      </FormField>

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

      <Button
        type="primary"
        size="large"
        block
        disabled={selections.length === 0}
        onClick={onContinue}
      >
        {t('planner.continue')}
      </Button>
    </SidePanel>
  );
}
