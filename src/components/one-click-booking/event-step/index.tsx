import { Button, DatePicker, InputNumber, Select } from 'antd';
import dayjs from 'dayjs';
import { ArrowRight } from 'lucide-react';
import { FormField } from '@/components/checkout/form-field';
import { CitySelect } from '@/components/global/city-select';
import { HowItWorks } from '@/components/one-click-booking/how-it-works';
import {
  FieldRow,
  Muted,
  Panel,
  PanelTitle,
  TwoColumns,
} from '@/components/one-click-booking/shared/styled';
import {
  formatRupees,
  isPastDay,
  parseRupees,
  useEventStep,
  type EventStepProps,
} from './helper';
import { Foot } from './styled';

export function EventStep({
  details,
  errors,
  onUpdate,
  onContinue,
}: EventStepProps) {
  const { t, eventTypes, errorOf, statusOf } = useEventStep(errors);

  return (
    <TwoColumns>
      <Panel>
        <div>
          <PanelTitle>{t('planner.eventTitle')}</PanelTitle>
          <Muted>{t('planner.eventIntro')}</Muted>
        </div>
        <FieldRow>
          <FormField
            label={t('planner.eventType')}
            htmlFor="planner-event-type"
            error={errorOf('eventType')}
          >
            <Select
              id="planner-event-type"
              size="large"
              value={details.eventType || undefined}
              onChange={value => onUpdate('eventType', value)}
              options={eventTypes}
              status={statusOf('eventType')}
              placeholder={t('planner.eventTypeHint')}
            />
          </FormField>
          <FormField
            label={t('planner.eventCity')}
            htmlFor="planner-city"
            error={errorOf('location')}
          >
            <CitySelect
              id="planner-city"
              size="large"
              value={details.location}
              onChange={city => onUpdate('location', city)}
              status={statusOf('location')}
            />
          </FormField>
        </FieldRow>
        <FieldRow>
          <FormField
            label={t('storefront.checkoutDate')}
            htmlFor="planner-date"
            error={errorOf('eventDate')}
          >
            <DatePicker
              id="planner-date"
              size="large"
              format="ddd, D MMM YYYY"
              inputReadOnly
              placeholder={t('storefront.checkoutDateHint')}
              value={details.eventDate ? dayjs(details.eventDate) : null}
              disabledDate={isPastDay}
              status={statusOf('eventDate')}
              onChange={value =>
                onUpdate('eventDate', value?.format('YYYY-MM-DD') ?? '')
              }
            />
          </FormField>
          <FormField
            label={t('storefront.checkoutGuestCount')}
            optionalLabel={t('storefront.optional')}
            htmlFor="planner-guests"
          >
            <InputNumber
              id="planner-guests"
              size="large"
              min={1}
              max={50000}
              precision={0}
              controls={false}
              inputMode="numeric"
              value={details.guestCount}
              onChange={value => onUpdate('guestCount', value)}
              placeholder={t('storefront.checkoutGuestHint')}
            />
          </FormField>
        </FieldRow>
        <FormField
          label={t('planner.totalBudget')}
          optionalLabel={t('storefront.optional')}
          htmlFor="planner-budget"
        >
          <InputNumber<number>
            id="planner-budget"
            size="large"
            min={0}
            step={5000}
            controls={false}
            inputMode="numeric"
            prefix="₹"
            formatter={formatRupees}
            parser={parseRupees}
            value={details.budget}
            onChange={value => onUpdate('budget', value || null)}
            placeholder={t('planner.totalBudgetHint')}
          />
          <Muted>{t('planner.totalBudgetNote')}</Muted>
        </FormField>
        <Foot>
          <Button
            type="primary"
            size="large"
            icon={<ArrowRight size={16} />}
            iconPlacement="end"
            onClick={onContinue}
          >
            {t('planner.toServices')}
          </Button>
        </Foot>
      </Panel>
      <HowItWorks />
    </TwoColumns>
  );
}
