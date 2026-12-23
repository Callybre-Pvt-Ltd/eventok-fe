import { useTranslation } from 'react-i18next';
import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { useRecentlyViewedStrip } from './helper';

export function RecentlyViewed({ exclude }: { exclude?: string }) {
  const { t } = useTranslation();
  const items = useRecentlyViewedStrip(exclude);
  return (
    <RecommendationStrip title={t('storefront.recentlyViewed')} items={items} />
  );
}
