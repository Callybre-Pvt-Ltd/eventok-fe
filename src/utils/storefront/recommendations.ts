import type { CatalogService, RecommendationItem } from '@/types/catalog';

/** Plain services as strip cards, which then show the category instead of a reason. */
export const toStripItems = (
  services: CatalogService[],
): RecommendationItem[] =>
  services.map(service => ({
    service,
    categoryName: service.tags[0] ?? null,
    categorySlug: service.categorySlug,
    imageUrl: service.images[0] ?? null,
    reason: '',
    matchType: 'listed',
    compatibleWithSelection: true,
  }));
