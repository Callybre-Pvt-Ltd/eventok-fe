import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useBasket } from '@/hooks/storefront/use-basket';
import { useRecentlyViewed } from '@/hooks/storefront/use-recently-viewed';
import { catalogService } from '@/services';
import { toStripItems } from '@/utils/storefront/recommendations';

const SHOWN = 8;
/** The latest choices say most about what someone is planning now. */
const CLUES = 6;

export function useSuggestedServices(
  exclude: string[] = [],
  personalOnly = false,
) {
  const { t } = useTranslation();
  const { cart, wishlist } = useBasket();
  const { viewed } = useRecentlyViewed();
  // Fixed while the page is open: adding a card must not reshuffle the row under the finger.
  const [clues] = useState(() =>
    [
      ...new Set([
        ...cart.map(line => line.serviceSlug),
        ...wishlist,
        ...viewed,
      ]),
    ].slice(0, CLUES),
  );

  const { data } = useQuery({
    queryKey: ['storefront', 'suggested', clues],
    queryFn: async () => {
      const picked = clues.length
        ? (await catalogService.getBatchRecommendations(clues, SHOWN)).data
        : null;
      if (picked?.length) return { isPersonal: true, items: picked };
      const popular = await catalogService.list({ pageSize: SHOWN * 2 });
      return { isPersonal: false, items: toStripItems(popular.data ?? []) };
    },
    enabled: clues.length > 0 || !personalOnly,
    staleTime: 5 * 60_000,
  });

  const hidden = new Set(exclude);
  return {
    title: t(
      data?.isPersonal ? 'storefront.pickedForYou' : 'storefront.popularTitle',
    ),
    subtitle: t(
      data?.isPersonal
        ? 'storefront.pickedForYouText'
        : 'storefront.popularText',
    ),
    items: (personalOnly && !data?.isPersonal ? [] : data?.items ?? [])
      .filter(item => !hidden.has(item.service.id))
      .slice(0, SHOWN),
  };
}
