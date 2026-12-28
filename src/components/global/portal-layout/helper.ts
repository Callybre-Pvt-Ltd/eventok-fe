import { useTranslation } from 'react-i18next';
import type { UserRole } from '@/types';
import { usePortalSidebar } from '@/components/global/portal-sidebar/helper';
import { useAuth } from '@/hooks/auth/use-auth';
import { useTheme } from '@/theme';

const PORTAL_COPY: Record<UserRole, { eyebrow: string; label: string }> = {
  super_admin: { eyebrow: 'EventOK control', label: 'Super admin portal' },
  admin: { eyebrow: 'EventOK control', label: 'Admin portal' },
  vendor: { eyebrow: 'EventOK partners', label: 'Vendor workspace' },
  customer: { eyebrow: 'EventOK', label: 'User portal' },
};

export function getEffectivePortalRole(
  routeRole: UserRole,
  userRole?: UserRole,
): UserRole {
  return routeRole === 'admin'
    ? userRole === 'super_admin'
      ? 'super_admin'
      : 'admin'
    : routeRole;
}

export function usePortalLayout(role: UserRole) {
  const { palette } = useTheme();
  const { t } = useTranslation();
  const { session } = useAuth();
  const sidebar = usePortalSidebar(role);
  const copy = PORTAL_COPY[role] ?? {
    eyebrow: t('common.appName'),
    label: t('common.appName'),
  };

  const vendorStatus = session?.user.vendorStatus;
  const applicationNotice =
    role === 'vendor' && vendorStatus && vendorStatus !== 'approved'
      ? vendorStatus === 'rejected'
        ? 'rejected'
        : 'pending'
      : null;

  return {
    role,
    palette,
    t,
    applicationNotice,
    portalEyebrow: copy.eyebrow,
    portalLabel: copy.label,
    appName: t('common.appName'),
    ...sidebar,
  };
}
