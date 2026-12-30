import { useCallback, useEffect, useRef, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { authService } from '@/services/authService';
import { useTheme } from '@/theme';
import type { User } from '@/types';
import {
  isValidPhoneInput,
  normalizeIndianOrE164Phone,
} from '@/utils/auth/post-auth';

export type OtpPanelStep = 'phone' | 'code';

export function formatPhoneSubmitError(
  rawMessage: string | undefined,
  t: (key: string) => string,
): string {
  const messageText = rawMessage?.trim();
  if (!messageText) {
    return t('common.error');
  }
  if (messageText.toLowerCase().includes('already registered')) {
    return t('auth.phoneAlreadyRegisteredHint');
  }
  return messageText;
}

export interface UseMobileOtpPanelOptions {
  phone: string;
  onPhoneChange: (next: string) => void;
  autoSendOnMount?: boolean;
  allowSaveWithoutSms?: boolean;
  beforeSend?: () => Promise<string | null>;
  onVerified: (user?: User) => Promise<void> | void;
  onSavedUnverified?: (user?: User) => Promise<void> | void;
}

export function useMobileOtpPanel({
  phone,
  autoSendOnMount = false,
  beforeSend,
  onVerified,
  onSavedUnverified,
}: UseMobileOtpPanelOptions) {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const [step, setStep] = useState<OtpPanelStep>('phone');
  const [otpCode, setOtpCode] = useState('');
  const [maskedPhone, setMaskedPhone] = useState<string | null>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [smsUnconfigured, setSmsUnconfigured] = useState(false);
  const [missingConfigKeys, setMissingConfigKeys] = useState<string[]>([]);
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [statusResolved, setStatusResolved] = useState(false);
  const autoSentRef = useRef(false);

  const checkSmsAvailability = useCallback(
    async (userTriggered = false) => {
      setCheckingStatus(true);
      try {
        const res = await authService.getPhoneVerificationStatus();
        if (res.error || !res.data) {
          setError(res.error ?? t('auth.portalUnavailable'));
          return false;
        }
        const configured = Boolean(res.data.sms_configured);
        setSmsUnconfigured(!configured);
        setMissingConfigKeys(res.data.missing_config ?? []);
        setError(null);
        if (userTriggered) {
          if (configured) {
            message.success(t('auth.smsAvailableNow'));
          } else {
            message.info(t('auth.smsStillUnavailable'));
          }
        }
        return configured;
      } finally {
        setCheckingStatus(false);
        setStatusResolved(true);
      }
    },
    [t],
  );

  useEffect(() => {
    void checkSmsAvailability(false);
  }, [checkSmsAvailability]);

  useEffect(() => {
    if (cooldownSeconds <= 0) return undefined;
    const timer = window.setInterval(() => {
      setCooldownSeconds(prev => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const sendOtp = useCallback(async () => {
    const cleanPhone = phone.trim();
    if (!isValidPhoneInput(cleanPhone)) {
      setError(t('auth.invalidPhone'));
      return;
    }

    setError(null);
    setSmsUnconfigured(false);
    setSending(true);
    try {
      if (beforeSend) {
        const preError = await beforeSend();
        if (preError) {
          setError(preError);
          return;
        }
      }

      const normalized = normalizeIndianOrE164Phone(cleanPhone);
      const res = await authService.sendPhoneOtp(normalized);
      if (res.error || !res.data) {
        const errMsg = res.error ?? t('common.error');
        const lower = errMsg.toLowerCase();
        const isUnconfigured =
          lower.includes('sms_provider') ||
          lower.includes('not configured') ||
          lower.includes('not found');
        setSmsUnconfigured(isUnconfigured);
        setError(
          isUnconfigured
            ? null
            : formatPhoneSubmitError(res.error ?? undefined, t),
        );
        return;
      }

      if (res.data.already_verified) {
        await onVerified();
        return;
      }

      setMaskedPhone(res.data.phone_masked);
      setCooldownSeconds(res.data.resend_cooldown_seconds || 60);
      setOtpCode('');
      setStep('code');
      message.success(
        t('auth.verifyPhoneOtpSent', { phone: res.data.phone_masked }),
      );
    } finally {
      setSending(false);
    }
  }, [beforeSend, onVerified, phone, t]);

  useEffect(() => {
    if (
      !autoSendOnMount ||
      !statusResolved ||
      smsUnconfigured ||
      autoSentRef.current
    ) {
      return;
    }
    if (!isValidPhoneInput(phone.trim())) return;
    autoSentRef.current = true;
    void sendOtp();
  }, [autoSendOnMount, phone, sendOtp, smsUnconfigured, statusResolved]);

  const verifyOtp = useCallback(async () => {
    const cleanPhone = phone.trim();
    if (!isValidPhoneInput(cleanPhone)) {
      setError(t('auth.invalidPhone'));
      return;
    }
    const cleanCode = otpCode.trim();
    if (!/^\d{6}$/.test(cleanCode)) {
      setError(t('auth.verifyPhoneInvalidCode'));
      return;
    }

    setError(null);
    setVerifying(true);
    try {
      const normalized = normalizeIndianOrE164Phone(cleanPhone);
      const res = await authService.verifyPhoneOtp(normalized, cleanCode);
      if (res.error || !res.data) {
        setError(formatPhoneSubmitError(res.error ?? undefined, t));
        return;
      }
      message.success(t('auth.verifyPhoneSuccess'));
      await onVerified(res.data);
    } finally {
      setVerifying(false);
    }
  }, [onVerified, otpCode, phone, t]);

  const changePhoneNumber = useCallback(() => {
    setError(null);
    setOtpCode('');
    setStep('phone');
  }, []);

  const updateOtpCode = useCallback((raw: string) => {
    setError(null);
    setOtpCode(raw.replace(/\D/g, '').slice(0, 6));
  }, []);

  const saveMobileOnly = useCallback(async () => {
    const cleanPhone = phone.trim();
    if (!isValidPhoneInput(cleanPhone)) {
      setError(t('auth.invalidPhone'));
      return;
    }

    setError(null);
    setSending(true);
    try {
      if (beforeSend) {
        const preError = await beforeSend();
        if (preError) {
          setError(preError);
          return;
        }
      }

      const normalized = normalizeIndianOrE164Phone(cleanPhone);
      const res = await authService.updateMe({ phone: normalized });
      if (res.error || !res.data) {
        setError(formatPhoneSubmitError(res.error ?? undefined, t));
        return;
      }

      if (onSavedUnverified) {
        await onSavedUnverified(res.data);
      } else {
        await onVerified(res.data);
      }
    } finally {
      setSending(false);
    }
  }, [beforeSend, onSavedUnverified, onVerified, phone, t]);

  return {
    palette,
    step,
    otpCode,
    updateOtpCode,
    maskedPhone,
    cooldownSeconds,
    sending,
    verifying,
    checkingStatus,
    statusResolved,
    error,
    setError,
    smsUnconfigured,
    missingConfigKeys,
    checkSmsAvailability,
    sendOtp,
    saveMobileOnly,
    verifyOtp,
    changePhoneNumber,
  };
}
