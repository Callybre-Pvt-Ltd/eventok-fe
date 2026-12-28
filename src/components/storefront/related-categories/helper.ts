import { useQuery } from '@tanstack/react-query';
import { catalogService } from '@/services';

const SHOWN = 6;

export function useRelatedCategories(slug?: string) {
  const { data } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => (await catalogService.getCategories()).data ?? [],
    staleTime: 5 * 60_000,
  });
  const categories = data ?? [];
  const current = categories.find(category => category.slug === slug);

  const closeness = (category: (typeof categories)[number]) =>
    Number(category.eventType === current?.eventType) * 2 +
    Number(category.serviceCount > 0);

  return categories
    .filter(category => category.slug !== slug)
    .sort((a, b) => closeness(b) - closeness(a))
    .slice(0, SHOWN);
}
