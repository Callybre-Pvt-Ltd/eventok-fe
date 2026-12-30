import { lazy, Suspense } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCategoryNav } from './helper';
import { NavBar, NavGroup, NavScroller, NavTrigger } from './styled';

const CategoryNavMenu = lazy(
  () => import('@/components/storefront/category-nav-menu'),
);

export function CategoryNav() {
  const { t } = useTranslation();
  const { groups, current, hasMenus, navRef } = useCategoryNav();

  return (
    <NavBar aria-label={t('storefront.navAllServices')}>
      <NavScroller ref={navRef}>
        {groups.map(group => {
          const opensMenu = hasMenus && group.children.length > 0;
          const trigger = (
            <NavGroup key={group.key}>
              <NavTrigger to={group.to} $active={current === group.to}>
                {t(group.labelKey)}
                {opensMenu && <ChevronDown size={14} aria-hidden="true" />}
              </NavTrigger>
            </NavGroup>
          );

          return opensMenu ? (
            <Suspense key={group.key} fallback={trigger}>
              <CategoryNavMenu group={group}>{trigger}</CategoryNavMenu>
            </Suspense>
          ) : (
            trigger
          );
        })}
      </NavScroller>
    </NavBar>
  );
}
