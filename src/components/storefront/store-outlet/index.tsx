import { Outlet } from 'react-router-dom';
import { Store } from 'lucide-react';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ROUTES } from '@/constants/routes';
import { useStoreOutlet } from './helper';
import { AccountNavBar, AccountTab, PageContainer } from './styled';

/**
 * Renders nested routes inside the normal storefront chrome.
 */
export function StoreOutlet() {
  const { t, tabs, tabsRef, isCustomerArea, hasVendorAccount } =
    useStoreOutlet();

  return (
    <StoreLayout>
      <PageContainer>
        {isCustomerArea && (
          <AccountNavBar ref={tabsRef} aria-label={t('customer.accountNav')}>
            {tabs.map(tab => (
              <AccountTab
                key={tab.to}
                to={tab.to}
                $active={tab.active}
                aria-current={tab.active ? 'page' : undefined}
              >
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
