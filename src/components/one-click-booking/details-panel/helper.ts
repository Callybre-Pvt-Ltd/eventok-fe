import dayjs, { type Dayjs } from 'dayjs';
import { useTranslation } from 'react-i18next';
import {
  EVENT_TYPE_OPTIONS,
  GUEST_COUNT_PRESETS,
  QUICK_CITIES,
} from '@/constants/one-click-booking';
import type { CustomerAddress } from '@/types';
import type {
  OneClickEventDetails,
  UpdateEventDetail,
} from '@/types/one-click-booking';

export interface DetailsPanelProps {
  details: OneClickEventDetails;
  selectedAddressId: string | null;
  onSelectAddress: (address: CustomerAddress) => void;
  onClearAddress: () => void;
  onUpdate: UpdateEventDetail;
}

export const isPastDay = (date: Dayjs): boolean =>
  date.isBefore(dayjs(), 'day');

export function useDetailsPanel(details: OneClickEventDetails) {
  const { t } = useTranslation();
  const typedCity = details.location.trim().toLowerCase();

  return {
    eventTypeOptions: EVENT_TYPE_OPTIONS.map(({ value, labelKey }) => ({
      value: value as string,
      label: t(labelKey),
    })),
    guestOptions: GUEST_COUNT_PRESETS.map(count => ({
      value: String(count),
      label: String(count),
    })),
    cityValue:
      QUICK_CITIES.find(city => city.toLowerCase() === typedCity) ?? '',
  };
}
