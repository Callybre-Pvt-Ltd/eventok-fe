import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { authService } from '@/services/authService';
import { useTheme } from '@/theme';
import { readNextPath } from '@/utils/auth/auth-return';
import {
  getPostAuthPath,
  getSafeReturnPath,
  needsMobileCollection,
} from '@/utils/auth/post-auth';

export function useCompleteProfilePage() {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const { session, refreshSession, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = readNextPath(location.search);

  const user = session?.user;
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [nameError, setNameError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setFullName(prev => prev || user.name || '');
    setPhone(prev => prev || user.phone || '');
  }, [user]);

  const navigateAfterCompletion = useCallback(
    (activeUser = user) => {
      if (!activeUser) return;
      const target = nextPath
        ? getSafeReturnPath(
            nextPath,
            activeUser.role,
            activeUser.vendorStatus,
            activeUser.vendorId,
          )
        : getPostAuthPath(activeUser.role, activeUser.vendorStatus);
      navigate(target, { replace: true });
    },
    [navigate, nextPath, user],
  );

  // Do not hold users who already have a mobile number on /complete-profile.
  useEffect(() => {
    if (user && !needsMobileCollection(user)) {
      navigateAfterCompletion(user);
    }
  }, [navigateAfterCompletion, user]);

  const syncNameBeforeSend = useCallback(async (): Promise<string | null> => {
    const cleanName = fullName.trim();
    if (cleanName.length < 2) {
      const msg = t('auth.fullNameRequired');
      setNameError(msg);
      return msg;
    }
    setNameError(null);
    if (user && cleanName !== user.name.trim()) {
      const res = await authService.updateMe({ full_name: cleanName });
      if (res.error) return res.error;
    }
    return null;
  }, [fullName, t, user]);

  const handleVerified = useCallback(async () => {
    const refreshed = await refreshSession();
    navigateAfterCompletion(refreshed?.user ?? user);
  }, [navigateAfterCompletion, refreshSession, user]);

  const handleSavedUnverified = useCallback(async () => {
    const refreshed = await refreshSession();
    message.success(t('auth.mobileSavedPendingOtp'));
    navigateAfterCompletion(refreshed?.user ?? user);
  }, [navigateAfterCompletion, refreshSession, t, user]);

  const handleSignOut = useCallback(async () => {
    await logout();
    navigate(ROUTES.LOGIN, { replace: true });
  }, [logout, navigate]);

  return {
    palette,
    user,
    fullName,
    setFullName: (val: string) => {
      setNameError(null);
      setFullName(val);
    },
    phone,
    setPhone,
    nameError,
    syncNameBeforeSend,
    handleVerified,
    handleSavedUnverified,
    handleSignOut,
  };
}
