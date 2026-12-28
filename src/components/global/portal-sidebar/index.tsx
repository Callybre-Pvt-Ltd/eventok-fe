import { ChevronLeft, ChevronRight, ExternalLink, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/global/brand-logo';
import { brandColors } from '@/theme/brand';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import type { UserRole } from '@/types';
import type { ThemePalette } from '@/theme';
import { groupNavItems, type NavItem } from './helper';
import {
  BrandBlock,
  CollapseBtn,
  BackToSiteLink,
  LogoutBtn,
  NavBadge,
  NavGroup,
  NavGroupLabel,
  NavItem as NavItemLink,
  NavLabel,
  NavList,
  Overlay,
  Sidebar,
  SidebarEyebrow,
  SidebarFooter,
  SidebarHeader,
} from './styled';

interface PortalSidebarProps {
  role: UserRole;
  palette: ThemePalette;
  portalEyebrow: string;
  navItems: NavItem[];
  collapsed: boolean;
  mobileOpen: boolean;
  isActive: (path: string) => boolean;
  toggleCollapse: () => void;
  closeMobile: () => void;
}

export function PortalSidebar({
  palette,
  portalEyebrow,
  navItems,
  collapsed,
  mobileOpen,
  isActive,
  toggleCollapse,
  closeMobile,
}: PortalSidebarProps) {
  const { t } = useTranslation();
  const { logout } = useAuth();

  return (
    <>
      <Overlay $palette={palette} $visible={mobileOpen} onClick={closeMobile} />
      <Sidebar
        $palette={palette}
        $collapsed={collapsed}
        $mobileOpen={mobileOpen}
      >
        <SidebarHeader $palette={palette} $collapsed={collapsed}>
          <BrandBlock $collapsed={collapsed}>
            <SidebarEyebrow $collapsed={collapsed}>
              {portalEyebrow}
            </SidebarEyebrow>
            <BrandLogo
              size={26}
              color={brandColors.white}
              accentColor={brandColors.orange600}
              collapsed={collapsed}
              to={ROUTES.HOME}
            />
          </BrandBlock>
          <CollapseBtn
            $palette={palette}
            onClick={toggleCollapse}
            aria-label={t('nav.toggleSidebar')}
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </CollapseBtn>
        </SidebarHeader>
        <NavList>
          {groupNavItems(navItems).map(group => (
            <NavGroup key={group.key ?? 'main'}>
              {group.key && (
                <NavGroupLabel $collapsed={collapsed}>
                  {t(group.key)}
                </NavGroupLabel>
              )}
              {group.items.map(item => (
                <NavItemLink
                  key={item.path}
                  to={item.path}
                  title={collapsed ? t(item.labelKey) : undefined}
                  aria-current={isActive(item.path) ? 'page' : undefined}
                  $palette={palette}
                  $active={isActive(item.path)}
                  onClick={closeMobile}
                >
                  <item.icon size={18} />
                  <NavLabel $collapsed={collapsed}>{t(item.labelKey)}</NavLabel>
                  {Boolean(item.badge) && (
                    <NavBadge
                      $active={isActive(item.path)}
                      $collapsed={collapsed}
                    >
                      {item.badge}
                    </NavBadge>
                  )}
                </NavItemLink>
              ))}
            </NavGroup>
          ))}
        </NavList>
        <SidebarFooter $palette={palette}>
          <BackToSiteLink
            $palette={palette}
            to={ROUTES.HOME}
            onClick={closeMobile}
          >
            <ExternalLink size={16} />
            <NavLabel $collapsed={collapsed}>{t('common.backToSite')}</NavLabel>
          </BackToSiteLink>
          <LogoutBtn $palette={palette} onClick={() => logout()}>
            <LogOut size={16} />
            <NavLabel $collapsed={collapsed}>{t('common.logout')}</NavLabel>
          </LogoutBtn>
        </SidebarFooter>
      </Sidebar>
    </>
  );
}
