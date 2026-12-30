import { useCallback, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import {
  vendorDocumentsQueryKey,
  vendorQueryKey,
} from '@/constants/vendorApplication';
import { useAuth } from '@/hooks/auth/use-auth';
import { vendorService } from '@/services/vendorService';
import { withNextPath } from '@/utils/auth/auth-return';

const REVIEW_POLL_MS = 30_000;

export interface BecomeVendorLoadStateInput {
  isLoading: boolean;
  isSignedIn: boolean;
  hasSession: boolean;
  sessionFailed: boolean;
  sessionError?: string | null;
  vendorId?: string;
  applicationLoading: boolean;
  applicationError: boolean;
  hasVendor: boolean;
}

export function resolveBecomeVendorLoadState({
  isLoading,
  isSignedIn,
  hasSession,
  sessionFailed,
  sessionError,
  vendorId,
  applicationLoading,
  applicationError,
  hasVendor,
}: BecomeVendorLoadStateInput) {
  const waitingForSession =
    isLoading || (isSignedIn && !hasSession && !sessionFailed);
  const authError = isSignedIn && !hasSession && !isLoading && sessionFailed;
  const waitingForVendor =
    Boolean(vendorId) && applicationLoading && !applicationError;

  return {
    isLoading: waitingForSession || waitingForVendor,
    error: authError || (applicationError && !hasVendor),
    errorMessage: authError ? sessionError ?? undefined : undefined,
    isGuest: !hasSession,
  };
}

export function useBecomeVendorPage() {
  const { t } = useTranslation();
  const {
    session,
    isLoading,
    isSignedIn,
    sessionFailed,
    sessionError,
    refreshSession,
  } = useAuth();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);
  const userId = session?.user.id;
  const vendorId = session?.user.vendorId;
  const queryKey = vendorQueryKey(userId);

  const application = useQuery({
    queryKey,
    queryFn: async () => {
      const res = await vendorService.getMe();
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
    enabled: Boolean(vendorId),
    // The applicant sees the decision without reloading.
    refetchInterval: query =>
      query.state.data?.status === 'approved' ? false : REVIEW_POLL_MS,
  });

  // Fetch KYC documents alongside `/vendors/me` instead of waiting for ApplicationStatus to mount.
  useEffect(() => {
    if (!vendorId) return;
    void queryClient.prefetchQuery({
      queryKey: vendorDocumentsQueryKey(vendorId),
      queryFn: async () => {
        const res = await vendorService.listVerifications(vendorId);
        if (res.error) throw new Error(res.error);
        return res.data ?? [];
      },
    });
  }, [queryClient, vendorId]);

  const onSubmitted = useCallback(async () => {
    await Promise.all([
      refreshSession(),
      queryClient.invalidateQueries({ queryKey: vendorQueryKey(userId) }),
    ]);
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

  const loadState = resolveBecomeVendorLoadState({
    isLoading,
    isSignedIn,
    hasSession: Boolean(session),
    sessionFailed,
    sessionError,
    vendorId,
    applicationLoading: application.isLoading,
    applicationError: application.isError,
    hasVendor: Boolean(vendor),
  });

  const retry = useCallback(() => {
    if (!session) {
      void refreshSession();
      return;
    }
    void application.refetch();
  }, [application, refreshSession, session]);

  return {
    t,
    vendor,
    isLoading: loadState.isLoading,
    error: loadState.error,
    errorMessage:
      loadState.errorMessage ??
      (loadState.error && !session ? t('auth.portalUnavailable') : undefined),
    retry,
    isGuest: loadState.isGuest,
    editing,
    startEditing: () => setEditing(true),
    onSubmitted,
    registerPath: withNextPath(ROUTES.REGISTER, ROUTES.BECOME_VENDOR),
    loginPath: withNextPath(ROUTES.LOGIN, ROUTES.BECOME_VENDOR),
  };
}
