import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/auth/use-auth';
import { ROUTES } from '@/constants/routes';
import { readNextPath, withNextPath } from '@/utils/auth/auth-return';
import { getPostAuthPath, getSafeReturnPath } from '@/utils/auth/post-auth';
import type { Session } from '@/types';

/** Route each role to its proper portal or storefront destination. */
const landingPath = (session: Session) =>
  getPostAuthPath(session.user.role, session.user.vendorStatus);

/** Resolves the correct portal after Clerk sign-in / SSO completes. */
export function useAuthContinuePage() {
  const {
    session,
    isLoading,
    isSignedIn,
    sessionFailed,
    sessionError,
    refreshSession,
    logout,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Read, never consumed: this render can run more than once (StrictMode remounts),
  // and a value that disappeared on the first read sent people to the wrong page.
  const nextPath = readNextPath(location.search);
  const [retrying, setRetrying] = useState(false);

  const retry = () => {
    setRetrying(true);
    void refreshSession().then(next => {
      setRetrying(false);
      if (next) {
        const target = nextPath
          ? getSafeReturnPath(
              nextPath,
              next.user.role,
              next.user.vendorStatus,
              next.user.vendorId,
            )
          : landingPath(next);
        navigate(target, { replace: true });
      }
    });
  };

  return {
    // An explicit safe destination (e.g. checkout) wins over the default landing page.
    redirectTo: session
      ? nextPath
        ? getSafeReturnPath(
            nextPath,
            session.user.role,
            session.user.vendorStatus,
            session.user.vendorId,
          )
        : landingPath(session)
      : null,
    loginPath:
      !session && !isSignedIn && !isLoading
        ? withNextPath(ROUTES.LOGIN, nextPath)
        : null,
    failed: isSignedIn && !session && !isLoading && sessionFailed && !retrying,
    sessionError,
    retry,
    signOut: () => void logout(),
  };
}
