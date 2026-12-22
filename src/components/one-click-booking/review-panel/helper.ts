import { useTranslation } from 'react-i18next';
import type { ConsolidatedPreviewResponse } from '@/types';

export function useReviewPanel(preview: ConsolidatedPreviewResponse | null) {
  const { t } = useTranslation();
  const blocked = Boolean(preview?.items.some(item => !item.is_bookable));

  if (!preview) return { t, blocked, banner: null };
  return {
    t,
    blocked,
    banner: blocked
      ? ({ type: 'error', title: t('planner.bannerBlocked') } as const)
      : preview.all_available
      ? ({ type: 'success', title: t('planner.bannerAvailable') } as const)
      : ({ type: 'info', title: t('planner.bannerOnRequest') } as const),
  };
}
