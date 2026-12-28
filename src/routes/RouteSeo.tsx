import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { matchPath, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { PRIVATE_ROUTE_SEO, PUBLIC_ROUTE_SEO } from '@/constants/seo';
import { applyPageSeo, organizationSchema } from '@/utils/seo';

export function RouteSeo() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const findRoute = (routes: typeof PUBLIC_ROUTE_SEO) =>
      routes.find(route => matchPath(route.path, pathname));
    const publicRoute = findRoute(PUBLIC_ROUTE_SEO);
    const route = publicRoute ?? findRoute(PRIVATE_ROUTE_SEO);
    const title = t(route?.titleKey ?? 'seo.notFoundTitle');
    const isHome = pathname === ROUTES.HOME;

    applyPageSeo({
      title: isHome ? title : t('seo.titleTemplate', { title }),
      description: t(route?.descriptionKey ?? 'seo.homeDescription'),
      isPrivate: !publicRoute,
      schema: isHome ? organizationSchema() : undefined,
    });
  }, [pathname, t]);

  return null;
}
