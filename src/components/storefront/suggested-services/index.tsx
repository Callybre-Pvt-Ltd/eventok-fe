import { RecommendationStrip } from '@/components/storefront/recommendation-strip';
import { useSuggestedServices } from './helper';

interface SuggestedServicesProps {
  /** Services already on the page, which should not be suggested again. */
  exclude?: string[];
  /** For pages that already list popular services. */
  personalOnly?: boolean;
}

/** Services picked from what this visitor looked at, saved or added; otherwise popular ones. */
export function SuggestedServices({
  exclude,
  personalOnly = false,
}: SuggestedServicesProps) {
  const { title, subtitle, items } = useSuggestedServices(
    exclude,
    personalOnly,
  );
  return (
    <RecommendationStrip title={title} subtitle={subtitle} items={items} />
  );
}
