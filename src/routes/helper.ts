import { ROUTES } from '@/constants/routes';
import type { User, UserRole } from '@/types';
import { withNextPath } from '@/utils/auth/auth-return';
import { getPostAuthPath, needsMobileCollection } from '@/utils/auth/post-auth';

export interface RouteAccessResult {
  allowed: boolean;
  redirectTo?: string;
}

export function getMandatoryProfileRedirect(
  user: User | null | undefined,
  pathname: string,
  allowIncompleteProfile: boolean = false,
): string | null {
  if (allowIncompleteProfile || !user) return null;
  if (!needsMobileCollection(user)) return null;
  if (pathname === ROUTES.COMPLETE_PROFILE) return null;
  return withNextPath(ROUTES.COMPLETE_PROFILE, pathname);
}

export function checkRouteAccess(
  user: User | null | undefined,
  roles?: UserRole[],
  _allowPendingVendor: boolean = false,
): RouteAccessResult {
  if (!user) {
    return { allowed: false, redirectTo: ROUTES.LOGIN };
  }

  const isVendorRoute = Boolean(roles && roles.includes('vendor'));

  const isAuthorizedForVendor =
    isVendorRoute && (user.role === 'vendor' || Boolean(user.vendorId));

  const isAuthorizedByPrimaryRole = Boolean(roles && roles.includes(user.role));

  if (roles && !isAuthorizedByPrimaryRole && !isAuthorizedForVendor) {
    return {
      allowed: false,
      redirectTo: getPostAuthPath(user.role, user.vendorStatus),
    };
  }

  return { allowed: true };
}
