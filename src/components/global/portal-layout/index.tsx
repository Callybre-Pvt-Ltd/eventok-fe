import '@/i18n/portal';
import { Alert, Button } from 'antd';
import { Menu, X } from 'lucide-react';
import { Link, Outlet } from 'react-router-dom';
import type { UserRole } from '@/types';
import { AccountAvatar } from '@/components/auth/account-avatar';
import { NotificationBell } from '@/components/global/notification-bell';
import { PortalSidebar } from '@/components/global/portal-sidebar';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { getRoleLabel } from '@/utils/auth/roles';
import { getEffectivePortalRole, usePortalLayout } from './helper';
import {
  Content,
  Layout,
  Main,
  MenuBtn,
  Notice,
  RolePill,
  TopBar,
  TopBarCopy,
  TopBarEyebrow,
  TopBarTitle,
  TopBarTrailing,
} from './styled';

interface PortalLayoutProps {
  role: UserRole;
}

export function PortalLayout({ role }: PortalLayoutProps) {
  const { session } = useAuth();
  const effectiveRole = getEffectivePortalRole(role, session?.user.role);
  const {
    t,
    applicationNotice,
    palette,
    portalLabel,
    portalEyebrow,
    navItems,
    collapsed,
    mobileOpen,
    isActive,
    toggleCollapse,
    toggleMobile,
    closeMobile,
  } = usePortalLayout(effectiveRole);

  return (
    <Layout $palette={palette}>
      <PortalSidebar
        role={effectiveRole}
        palette={palette}
        portalEyebrow={portalEyebrow}
        navItems={navItems}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        isActive={isActive}
        toggleCollapse={toggleCollapse}
        closeMobile={closeMobile}
      />
      <Main>
        <TopBar $palette={palette}>
          <MenuBtn
            $palette={palette}
            type="button"
            onClick={toggleMobile}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </MenuBtn>
          <TopBarCopy>
            <TopBarEyebrow>{portalEyebrow}</TopBarEyebrow>
            <TopBarTitle $palette={palette}>{portalLabel}</TopBarTitle>
          </TopBarCopy>
          <TopBarTrailing>
            <RolePill>{getRoleLabel(effectiveRole)}</RolePill>
            <NotificationBell role={effectiveRole} />
            <AccountAvatar />
          </TopBarTrailing>
        </TopBar>
        <Content>
          {applicationNotice && (
            <Notice>
              <Alert
                type={applicationNotice === 'rejected' ? 'error' : 'info'}
                showIcon
                title={t(`onboarding.banner_${applicationNotice}`)}
                action={
                  <Link to={ROUTES.BECOME_VENDOR}>
                    <Button size="small">
                      {t(`onboarding.bannerAction_${applicationNotice}`)}
                    </Button>
                  </Link>
                }
              />
            </Notice>
          )}
          <Outlet />
        </Content>
      </Main>
    </Layout>
  );
}
