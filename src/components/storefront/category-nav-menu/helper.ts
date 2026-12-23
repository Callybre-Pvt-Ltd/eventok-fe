import { createElement } from 'react';
import type { MenuProps } from 'antd';
import { useTranslation } from 'react-i18next';
import { AllLink, CategoryLink } from './styled';

export interface CategoryNavMenuGroup {
  key: string;
  labelKey: string;
  to: string;
  children: { slug: string; name: string }[];
}

export function useCategoryNavMenu(
  group: CategoryNavMenuGroup,
): MenuProps['items'] {
  const { t } = useTranslation();
  return [
    {
      key: `all-${group.key}`,
      label: createElement(
        AllLink,
        { to: group.to },
        `${t('common.viewAll')} ${t(group.labelKey)}`,
      ),
    },
    { type: 'divider' },
    ...group.children.map(category => ({
      key: category.slug,
      label: createElement(
        CategoryLink,
        { to: `/category/${category.slug}` },
        category.name,
      ),
    })),
  ];
}
