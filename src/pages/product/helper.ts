import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useParams, useSearchParams } from 'react-router-dom';
import {
  decodeCustomizationShareParam,
  STUDIO_DISCLAIMER,
} from '@/components/storefront/image-color-customizer/helper';
import { catalogService } from '@/services';
import type {
  CartAddonSelection,
  ImageCustomizationSelection,
  RecommendationItem,
} from '@/types/catalog';

export function useProductPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const [selectedAddons, setSelectedAddons] = useState<CartAddonSelection[]>(
    [],
  );
  const [customization, setCustomization] = useState<
    ImageCustomizationSelection | undefined
  >(undefined);

  const { data: service, isLoading } = useQuery({
    queryKey: ['storefront', 'product', slug],
    queryFn: async () => (await catalogService.getBySlug(slug)).data,
    enabled: Boolean(slug),
  });

  // Restore shared colour preference if URL contains ?customColors=...
  useEffect(() => {
    if (!service) return;
    const shared = decodeCustomizationShareParam(
      searchParams.get('customColors'),
    );
    if (!shared) return;
    const targetMedia =
      service.imageMedia?.find(m => m.id === shared.imageId) ??
      service.imageMedia?.[0];
    if (!targetMedia) return;
    setCustomization(
      prev =>
        prev ?? {
          imageId: targetMedia.id,
          originalUrl: targetMedia.imageUrl,
          previewUrl: targetMedia.imageUrl,
          combinationName: shared.combinationName,
          selections: shared.selections,
          aiPowered: false,
          disclaimer: STUDIO_DISCLAIMER,
        },
    );
  }, [searchParams, service]);

  // Reset per-product ephemeral add-on picks when switching product pages
  useEffect(() => {
    setSelectedAddons([]);
    setCustomization(undefined);
  }, [slug]);

  const { data: recommendations } = useQuery<RecommendationItem[]>({
    queryKey: ['storefront', 'product', slug, 'recommendations'],
    queryFn: async () => {
      const smart = await catalogService.getRecommendations(slug, 6);
      if (smart.data && smart.data.length > 0) return smart.data;
      const related = await catalogService.getRelated(
        slug,
        service?.categorySlug,
      );
      return (related.data ?? []).map(item => ({
        service: item,
        categoryName: item.tags[0] ?? null,
        categorySlug: item.categorySlug,
        imageUrl: item.images[0] ?? null,
        reason: 'Popular companion service for your celebration',
        matchType: 'complementary',
        compatibleWithSelection: true,
      }));
    },
    enabled: Boolean(slug && service),
  });

  useEffect(() => {
    if (!service) return;
    const previous = document.title;
    document.title = service.title;
    return () => {
      document.title = previous;
    };
  }, [service]);

  return {
    service: service ?? null,
    recommendations: recommendations ?? [],
    isLoading,
    selectedAddons,
    setSelectedAddons,
    customization,
    setCustomization,
  };
}
