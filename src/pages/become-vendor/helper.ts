import { useCallback, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { vendorQueryKey } from '@/constants/vendorApplication';
import { useAuth } from '@/hooks/auth/use-auth';
import { vendorService } from '@/services/vendorService';
import { withNextPath } from '@/utils/auth/auth-return';

const REVIEW_POLL_MS = 30_000;

export function useBecomeVendorPage() {
  const { t } = useTranslation();
  const { session, isLoading, isSignedIn, refreshSession } = useAuth();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const userId = session?.user.id;
  const queryKey = vendorQueryKey(userId);

  const application = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await vendorService.getMe();
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
    enabled: Boolean(session?.user.vendorId),
    // The applicant sees the decision without reloading.
    refetchInterval: query =>
      query.state.data?.status === 'approved' ? false : REVIEW_POLL_MS,
  });

  const onSubmitted = useCallback(async () => {
    await refreshSession();
    await queryClient.invalidateQueries({ queryKey: vendorQueryKey(userId) });
    setEditing(false);
    message.success(t('onboarding.submitted'));
    window.scrollTo({ top: 0 });
  }, [queryClient, refreshSession, t, userId]);

  const vendor = application.data ?? null;

  // The decision arrives here first; the rest of the app reads it from the session.
  const status = vendor?.status;
  const sessionStatus = session?.user.vendorStatus;
  useEffect(() => {
    if (status === 'approved' && sessionStatus !== 'approved') {
      void refreshSession();
    }
  }, [refreshSession, sessionStatus, status]);

  return {
    t,
    vendor,
    isLoading:
      isLoading ||
      (isSignedIn && !session) ||
      (Boolean(session?.user.vendorId) && application.isLoading),
    error: application.isError && !vendor,
    retry: () => void application.refetch(),
    isGuest: !session,
    editing,
    startEditing: () => setEditing(true),
    onSubmitted,
    registerPath: withNextPath(ROUTES.REGISTER, ROUTES.BECOME_VENDOR),
    loginPath: withNextPath(ROUTES.LOGIN, ROUTES.BECOME_VENDOR),
  };
}
