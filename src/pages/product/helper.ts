import i18n from '@/i18n';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { breadcrumbSchema, offerSchema } from '@/utils/seo';
import { useServiceBooking } from '@/components/storefront/booking-card/helper';
import { catalogService } from '@/services';
import type { CartAddonSelection, RecommendationItem } from '@/types/catalog';

export function useProductPage() {
  const { t } = useTranslation();
  const { slug = '' } = useParams<{ slug: string }>();
  const [selectedAddons, setSelectedAddons] = useState<CartAddonSelection[]>(
    [],
  );

  const {
    data: service,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['storefront', 'product', slug],
    queryFn: async () => {
      const res = await catalogService.getBySlug(slug);
      // Only a missing service is "not found"; anything else can be retried.
      if (res.error && res.error !== 'Service not found') {
        throw new Error(res.error);
      }
      return res.data;
    },
    enabled: Boolean(slug),
  });

  // Reset per-product ephemeral add-on picks when switching product pages
  useEffect(() => {
    setSelectedAddons([]);
  }, [slug]);

  const { data: recommendations } = useQuery<RecommendationItem[]>({
    queryKey: ['storefront', 'product', slug, 'recommendations'],
    queryFn: async () => {
      const smart = await catalogService.getRecommendations(slug, 4);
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
        reason: i18n.t('storefront.goesWellReason'),
        matchType: 'complementary',
        compatibleWithSelection: true,
      }));
    },
    enabled: Boolean(slug && service),
  });

  usePageSeo(
    service
      ? {
          title: service.title,
          description: service.description,
          image: service.images[0],
          schema: [
            offerSchema({
              name: service.title,
              description: service.description,
              images: service.images,
              price: service.price,
            }),
            breadcrumbSchema([
              { name: t('seo.shopTitle'), path: ROUTES.SHOP },
              { name: service.title, path: `/product/${service.slug}` },
            ]),
          ],
        }
      : service === null
      ? { title: t('seo.notFoundTitle'), isPrivate: true }
      : null,
  );

  const booking = useServiceBooking(service ?? null, selectedAddons);

  return {
    service: service ?? null,
    booking,
    notes: [
      {
        titleKey: 'storefront.pdpTabGoodToKnow',
        items: service?.goodToKnow ?? [],
      },
      {
        titleKey: 'storefront.pdpTabCancellation',
        items: service?.cancellationPolicy ?? [],
      },
    ].filter(note => note.items.length > 0),
    isError,
    retry: () => void refetch(),
    recommendations: recommendations ?? [],
    isLoading,
    selectedAddons,
    setSelectedAddons,
  };
}
