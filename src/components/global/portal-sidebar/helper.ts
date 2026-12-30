import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useBodyScrollLock } from '@/hooks/use-body-scroll-lock';
import {
  Banknote,
  BarChart3,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutGrid,
  RotateCcw,
  Star,
  Calendar,
  User,
  Wrench,
  IndianRupee,
  Users,
  Store,
  PackagePlus,
  type LucideIcon,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useAdminStats } from '@/hooks/admin/use-admin-stats';
import type { UserRole } from '@/types';

export interface NavItem {
  path: string;
  labelKey: string;
  icon: LucideIcon;
  /** Heading the item sits under; items sharing one are listed together. */
  groupKey?: string;
  /** How many things wait behind this link. */
  badge?: number;
}

export function groupNavItems(items: NavItem[]) {
  const groups: { key?: string; items: NavItem[] }[] = [];
  for (const item of items) {
    const current = groups[groups.length - 1];
    if (current && current.key === item.groupKey) current.items.push(item);
    else groups.push({ key: item.groupKey, items: [item] });
  }
  return groups;
}

const vendorNav: NavItem[] = [
  {
    path: ROUTES.VENDOR_DASHBOARD,
    labelKey: 'vendor.dashboard',
    icon: LayoutDashboard,
  },
  { path: ROUTES.VENDOR_SERVICES, labelKey: 'vendor.services', icon: Wrench },
  {
    path: ROUTES.VENDOR_PACKAGES,
    labelKey: 'vendor.packages',
    icon: PackagePlus,
  },
  { path: ROUTES.VENDOR_BOOKINGS, labelKey: 'vendor.bookings', icon: Calendar },
  {
    path: ROUTES.VENDOR_EARNINGS,
    labelKey: 'vendor.earnings',
    icon: IndianRupee,
  },
  { path: ROUTES.VENDOR_PROFILE, labelKey: 'vendor.profile', icon: User },
];

const adminNav: NavItem[] = [
  {
    path: ROUTES.ADMIN_DASHBOARD,
    labelKey: 'admin.dashboard',
    groupKey: 'admin.navOverview',
    icon: LayoutDashboard,
  },
  {
    path: ROUTES.ADMIN_ANALYTICS,
    labelKey: 'admin.analytics',
    groupKey: 'admin.navOverview',
    icon: BarChart3,
  },
  {
    path: ROUTES.ADMIN_VENDORS,
    labelKey: 'admin.vendors',
    groupKey: 'admin.navCatalogue',
    icon: Store,
  },
  {
    path: ROUTES.ADMIN_SERVICES,
    labelKey: 'admin.services',
    groupKey: 'admin.navCatalogue',
    icon: Wrench,
  },
  {
    path: ROUTES.ADMIN_CATEGORIES,
    labelKey: 'admin.categories',
    groupKey: 'admin.navCatalogue',
    icon: LayoutGrid,
  },
  {
    path: ROUTES.ADMIN_HERO_SLIDES,
    labelKey: 'admin.heroSlides',
    groupKey: 'admin.navCatalogue',
    icon: ImageIcon,
  },
  {
    path: ROUTES.ADMIN_BOOKINGS,
    labelKey: 'admin.bookings',
    groupKey: 'admin.navBookings',
    icon: Calendar,
  },
  {
    path: ROUTES.ADMIN_REVIEWS,
    labelKey: 'admin.reviews',
    groupKey: 'admin.navBookings',
    icon: Star,
  },
  {
    path: ROUTES.ADMIN_PAYMENTS,
    labelKey: 'admin.payments',
    groupKey: 'admin.navFinance',
    icon: IndianRupee,
  },
  {
    path: ROUTES.ADMIN_REFUNDS,
    labelKey: 'admin.refunds',
    groupKey: 'admin.navFinance',
    icon: RotateCcw,
  },
  {
    path: ROUTES.ADMIN_PAYOUTS,
    labelKey: 'admin.payouts',
    groupKey: 'admin.navFinance',
    icon: Banknote,
  },
  {
    path: ROUTES.ADMIN_CUSTOMERS,
    labelKey: 'admin.customers',
    groupKey: 'admin.navPeople',
    icon: Users,
  },
];

export function getNavItems(role: UserRole): NavItem[] {
  if (role === 'vendor') return vendorNav;
  return adminNav;
}

export function usePortalSidebar(role: UserRole) {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useBodyScrollLock(mobileOpen);

  const { data: stats } = useAdminStats(
    role === 'admin' || role === 'super_admin',
  );
  const navItems = useMemo(() => {
    const badges: Record<string, number | undefined> = {
      [ROUTES.ADMIN_VENDORS]: stats?.pendingVendors,
      [ROUTES.ADMIN_REVIEWS]: stats?.pendingReviews,
      [ROUTES.ADMIN_PAYOUTS]: stats?.pendingPayouts,
    };
    return getNavItems(role).map(item => ({
      ...item,
      badge: badges[item.path],
    }));
  }, [role, stats]);

  const isActive = useCallback(
    (path: string) =>
      location.pathname === path || location.pathname.startsWith(`${path}/`),
    [location.pathname],
  );

  const toggleCollapse = useCallback(() => {
    setCollapsed(prev => !prev);
  }, []);

  const toggleMobile = useCallback(() => {
    setMobileOpen(prev => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMobile();
    };

    const onResize = () => {
      if (window.innerWidth >= 992) closeMobile();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen, closeMobile]);

  useEffect(() => {
    closeMobile();
  }, [location.pathname, closeMobile]);

  return {
    navItems,
    collapsed,
    mobileOpen,
    isActive,
    toggleCollapse,
    toggleMobile,
    closeMobile,
  };
}
