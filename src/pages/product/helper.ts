import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { breadcrumbSchema, offerSchema } from '@/utils/seo';
import { useRecentlyViewed } from '@/hooks/storefront/use-recently-viewed';
import { useServiceBooking } from '@/components/storefront/booking-card/helper';
import { catalogService } from '@/services';
import type { CartAddonSelection } from '@/types/catalog';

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

  const { data: related, isFetched: relatedKnown } = useQuery({
    queryKey: ['storefront', 'product', slug, 'related'],
    queryFn: async () => (await catalogService.getRelated(slug)).data,
    enabled: Boolean(slug),
    staleTime: 5 * 60_000,
  });

  const { remember } = useRecentlyViewed();
  const viewedId = service?.id;
  useEffect(() => {
    if (viewedId) remember(viewedId);
  }, [remember, viewedId]);

  usePageSeo(
    service
      ? {
          title: service.tags[0]
            ? `${service.title}: ${service.tags[0]}`
            : service.title,
          description: service.description,
          image: service.images[0],
          schema: [
            offerSchema({
              name: service.title,
              description: service.description,
              images: service.images,
              price: service.price,
              category: service.tags[0],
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
    similar: related?.similar ?? [],
    goesWell: related?.goesWell ?? [],
    needsIdeas:
      relatedKnown && !related?.similar.length && !related?.goesWell.length,
    isLoading,
    selectedAddons,
    setSelectedAddons,
  };
}
