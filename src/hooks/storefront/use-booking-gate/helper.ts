import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { withNextPath } from '@/utils/auth/auth-return';

/** Continues to a booking page, through login first when nobody is signed in. */
export function useBookingGate() {
  const navigate = useNavigate();
  const { isSignedIn } = useAuth();

  return useCallback(
    (destination: string = ROUTES.CHECKOUT) =>
      navigate(
        isSignedIn ? destination : withNextPath(ROUTES.LOGIN, destination),
      ),
    [isSignedIn, navigate],
  );
}
