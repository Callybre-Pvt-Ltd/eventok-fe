import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  Calendar,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  User,
} from 'lucide-react';
import { ENV } from '@/config/env';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';

export function useStoreOutlet() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const { session } = useAuth();
  const isCustomerArea = pathname.startsWith(ROUTES.CUSTOMER);
  const hasVendorAccount =
    session?.user.role === 'vendor' ||
    Boolean(session?.user.vendorId) ||
    Boolean(session?.user.vendorStatus);

  const tabs = [
    {
      to: ROUTES.CUSTOMER_DASHBOARD,
      label: t('customer.dashboard'),
      icon: LayoutDashboard,
      active:
        pathname === ROUTES.CUSTOMER || pathname === ROUTES.CUSTOMER_DASHBOARD,
    },
    {
      to: ROUTES.CUSTOMER_BOOKINGS,
      label: t('customer.bookings'),
      icon: Calendar,
      active: pathname === ROUTES.CUSTOMER_BOOKINGS,
    },
    ...(ENV.paymentsEnabled
      ? [
          {
            to: ROUTES.CUSTOMER_PAYMENTS,
            label: t('customer.payments'),
            icon: CreditCard,
            active: pathname === ROUTES.CUSTOMER_PAYMENTS,
          },
        ]
      : []),
    {
      to: ROUTES.CUSTOMER_CHAT,
      label: t('customer.chat'),
      icon: MessageSquare,
      active: pathname === ROUTES.CUSTOMER_CHAT,
    },
    {
      to: ROUTES.CUSTOMER_NOTIFICATIONS,
      label: t('customer.notifications'),
      icon: Bell,
      active: pathname === ROUTES.CUSTOMER_NOTIFICATIONS,
    },
    {
      to: ROUTES.CUSTOMER_PROFILE,
      label: t('customer.profile'),
      icon: User,
      active: pathname === ROUTES.CUSTOMER_PROFILE,
    },
  ];

  // On a phone the tabs scroll sideways, so bring the open page's tab into view.
  const tabsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = tabsRef.current;
    const active = bar?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!bar || !active) return;
    bar.scrollTo({
      left: active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2,
    });
  }, [pathname]);

  return { t, tabs, tabsRef, isCustomerArea, hasVendorAccount };
}
