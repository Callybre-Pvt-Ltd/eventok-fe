import dayjs, { type Dayjs } from 'dayjs';
import { useTranslation } from 'react-i18next';
import { EVENT_TYPE_OPTIONS } from '@/constants/event-types';
import type {
  OneClickEventDetails,
  UpdateEventDetail,
} from '@/types/one-click-booking';
import type { EventErrors } from '@/utils/one-click-booking/event-details';

export interface EventStepProps {
  details: OneClickEventDetails;
  errors: EventErrors;
  onUpdate: UpdateEventDetail;
  onContinue: () => void;
}

export const isPastDay = (date: Dayjs): boolean =>
  date.isBefore(dayjs(), 'day');

/** 250000 → 2,50,000 */
export const formatRupees = (value?: number | string): string =>
  value === undefined || value === ''
    ? ''
    : Number(value).toLocaleString('en-IN');

export const parseRupees = (text?: string): number =>
  Number((text ?? '').replace(/\D/g, ''));

export function useEventStep(errors: EventErrors) {
  const { t } = useTranslation();

  return {
    t,
    eventTypes: EVENT_TYPE_OPTIONS.map(({ value, labelKey }) => ({
      value: value as string,
      label: t(labelKey),
    })),
    errorOf: (field: keyof EventErrors) => {
      const key = errors[field];
      return key ? t(key) : undefined;
    },
    statusOf: (field: keyof EventErrors) =>
      errors[field] ? ('error' as const) : undefined,
  };
}
