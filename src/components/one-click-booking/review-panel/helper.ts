import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { EVENT_TYPE_OPTIONS } from '@/constants/one-click-booking';
import type { ConsolidatedPreviewResponse } from '@/types';
import type { OneClickEventDetails } from '@/types/one-click-booking';

export function useReviewPanel(
  preview: ConsolidatedPreviewResponse,
  details: OneClickEventDetails,
) {
  const { t } = useTranslation();
  const blocked = preview.items.some(item => !item.is_bookable);
  const eventType = EVENT_TYPE_OPTIONS.find(
    option => option.value === details.eventType,
  );
  const when = [
    details.eventDate && dayjs(details.eventDate).format('DD MMM YYYY'),
    details.eventTime && dayjs(details.eventTime, 'HH:mm').format('h:mm A'),
  ];
  const where = [details.venueAddress, details.location, details.pincode];

  return {
    blocked,
    banner: blocked
      ? ({ type: 'error', title: t('planner.bannerBlocked') } as const)
      : preview.all_available
      ? ({ type: 'success', title: t('planner.bannerAvailable') } as const)
      : ({ type: 'warning', title: t('planner.bannerOnRequest') } as const),
    facts: [
      {
        label: t('storefront.checkoutEventType'),
        value: eventType ? t(eventType.labelKey) : details.eventType,
      },
      {
        label: t('storefront.checkoutDate'),
        value: when.filter(Boolean).join(', '),
      },
      {
        label: t('storefront.checkoutVenue'),
        value: where.filter(Boolean).join(', '),
      },
      {
        label: t('storefront.checkoutGuestCount'),
        value: details.guestCount ? String(details.guestCount) : '',
      },
      { label: t('planner.notes'), value: details.requirements.trim() },
    ].filter(fact => fact.value),
  };
}
