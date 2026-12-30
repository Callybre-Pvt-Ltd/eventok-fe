import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { DEFAULT_CATEGORY_TILES } from '@/constants/catalog';
import { ROUTES } from '@/constants/routes';
import { useAutoScroll } from '@/hooks/use-auto-scroll';
import { catalogService } from '@/services';
import { breakpoints } from '@/theme';
import type { CatalogEventType } from '@/types/catalog';

interface NavGroup {
  key: string;
  labelKey: string;
  to: string;
  eventType?: CatalogEventType;
  children: { slug: string; name: string; serviceCount?: number }[];
}

const MENUS_AFTER_MS = 800;

const GROUPS: Omit<NavGroup, 'children'>[] = [
  { key: 'all', labelKey: 'storefront.navAllServices', to: ROUTES.SHOP },
  {
    key: 'one-click',
    labelKey: 'storefront.navOneClickBooking',
    to: ROUTES.ONE_CLICK_BOOKING,
  },
  { key: 'packages', labelKey: 'storefront.navPackages', to: ROUTES.PACKAGES },
  {
    key: 'wedding',
    labelKey: 'storefront.navWedding',
    to: `${ROUTES.SHOP}?event=wedding`,
    eventType: 'wedding',
  },
  {
    key: 'birthday',
    labelKey: 'storefront.navBirthday',
    to: `${ROUTES.SHOP}?event=birthday`,
    eventType: 'birthday',
  },
  {
    key: 'anniversary',
    labelKey: 'storefront.navAnniversary',
    to: `${ROUTES.SHOP}?event=anniversary`,
    eventType: 'anniversary',
  },
  {
    key: 'baby-shower',
    labelKey: 'storefront.navBabyShower',
    to: `${ROUTES.SHOP}?event=baby-shower`,
    eventType: 'baby-shower',
  },
  {
    key: 'corporate',
    labelKey: 'storefront.navCorporate',
    to: `${ROUTES.SHOP}?event=corporate`,
    eventType: 'corporate',
  },
];

export function useCategoryNav() {
  const { data: categories } = useQuery({
    queryKey: ['storefront', 'categories'],
    queryFn: async () => {
      const res = await catalogService.getCategories();
      if (res.data && res.data.length > 0) return res.data;
      return DEFAULT_CATEGORY_TILES;
    },
    staleTime: 5 * 60_000,
  });

  const resolvedCategories =
    categories && categories.length > 0 ? categories : DEFAULT_CATEGORY_TILES;

  const groups = useMemo(
    () =>
      GROUPS.map(group => ({
        ...group,
        children: group.eventType
          ? resolvedCategories
              .filter(category => category.eventType === group.eventType)
              .slice(0, 8)
              .map(c => ({
                slug: c.slug,
                name: c.name,
                serviceCount: c.serviceCount,
              }))
          : [],
      })),
    [resolvedCategories],
  );

  const { pathname, search } = useLocation();
  const navRef = useAutoScroll<HTMLDivElement>(true);

  // Menus open by pointing, so touch screens keep plain links and never load the menu code.
  const [hasMenus, setHasMenus] = useState(false);
  useEffect(() => {
    const canPoint = window.matchMedia(
      `(hover: hover) and (min-width: ${breakpoints.lg}px)`,
    ).matches;
    if (!canPoint) return;
    const id = window.setTimeout(() => setHasMenus(true), MENUS_AFTER_MS);
    return () => window.clearTimeout(id);
  }, []);

  return { groups, current: `${pathname}${search}`, hasMenus, navRef };
}
