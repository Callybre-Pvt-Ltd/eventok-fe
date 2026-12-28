import { useTranslation } from 'react-i18next';
import { Navigate, useLocation } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import type { UserRole } from '@/types';
import { withNextPath } from '@/utils/auth/auth-return';
import { checkRouteAccess, getMandatoryProfileRedirect } from './helper';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: UserRole[];
  allowIncompleteProfile?: boolean;
}

export function ProtectedRoute({
  children,
  roles,
  allowIncompleteProfile = false,
}: ProtectedRouteProps) {
  const { t } = useTranslation();
  const {
    session,
    isLoading,
    isSignedIn,
    sessionFailed,
    sessionError,
    refreshSession,
    logout,
  } = useAuth();
  const location = useLocation();

  if (isLoading) return <LoadingState />;

  if (!session && isSignedIn && sessionFailed) {
    return (
      <div
        style={{
          minHeight: '55vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
        }}
      >
        <ErrorState
          message={sessionError ?? t('auth.portalUnavailable')}
          onRetry={() => void refreshSession()}
        />
        <Button variant="outline" onClick={() => void logout()}>
          {t('auth.signOut')}
        </Button>
      </div>
    );
  }

  if (!session) {
    return (
      <Navigate
        to={withNextPath(
          ROUTES.LOGIN,
          `${location.pathname}${location.search}`,
        )}
        replace
      />
    );
  }

  const completeProfileRedirect = getMandatoryProfileRedirect(
    session.user,
    `${location.pathname}${location.search}`,
    allowIncompleteProfile,
  );
  if (completeProfileRedirect) {
    return <Navigate to={completeProfileRedirect} replace />;
  }

  const access = checkRouteAccess(session.user, roles);
  if (!access.allowed && access.redirectTo) {
    return <Navigate to={access.redirectTo} replace />;
  }

  return <>{children}</>;
}
