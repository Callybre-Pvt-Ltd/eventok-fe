import { Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Bell,
  Calendar,
  CreditCard,
  LayoutDashboard,
  MessageSquare,
  Store,
  User,
} from 'lucide-react';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ENV } from '@/config/env';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { AccountNavBar, AccountTab, PageContainer } from './styled';

/**
 * Renders nested routes inside the normal storefront chrome.
 */
export function StoreOutlet() {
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

  return (
    <StoreLayout>
      <PageContainer>
        {isCustomerArea && (
          <AccountNavBar aria-label="Customer account navigation">
            {tabs.map(tab => (
              <AccountTab key={tab.to} to={tab.to} $active={tab.active}>
                <tab.icon size={14} aria-hidden />
                <span>{tab.label}</span>
              </AccountTab>
            ))}
            {hasVendorAccount && (
              <AccountTab to={ROUTES.VENDOR_DASHBOARD} $active={false}>
                <Store size={14} aria-hidden />
                <span>{t('customer.openVendorPortal')}</span>
              </AccountTab>
            )}
          </AccountNavBar>
        )}
        <Outlet />
      </PageContainer>
    </StoreLayout>
  );
}
