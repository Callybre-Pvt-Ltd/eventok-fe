import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { EVENT_TYPE_OPTIONS } from '@/constants/event-types';
import type { OneClickEventDetails } from '@/types/one-click-booking';
import { placeLabel } from '@/utils/locations/pincode';

export function useEventBar(details: OneClickEventDetails) {
  const { t } = useTranslation();
  const type = EVENT_TYPE_OPTIONS.find(
    option => option.value === details.eventType,
  );

  return {
    t,
    facts: (
      [
        { key: 'type', text: type ? t(type.labelKey) : details.eventType },
        { key: 'place', text: placeLabel(details.city, details.state) },
        {
          key: 'date',
          text:
            details.eventDate &&
            dayjs(details.eventDate).format('ddd, D MMM YYYY'),
        },
        {
          key: 'guests',
          text: details.guestCount
            ? t('planner.guests', { count: details.guestCount })
            : '',
        },
      ] as const
    ).filter(fact => fact.text),
  };
}
