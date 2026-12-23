import type { ReactNode } from 'react';
import { Dropdown } from 'antd';
import { useCategoryNavMenu, type CategoryNavMenuGroup } from './helper';

interface CategoryNavMenuProps {
  group: CategoryNavMenuGroup;
  children: ReactNode;
}

/** The categories under one occasion, opened by pointing at it. */
export default function CategoryNavMenu({
  group,
  children,
}: CategoryNavMenuProps) {
  const items = useCategoryNavMenu(group);
  return (
    <Dropdown menu={{ items }} trigger={['hover']} placement="bottomLeft">
      {children}
    </Dropdown>
  );
}
