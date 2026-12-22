import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import { usePlanReview } from '@/hooks/one-click-booking/use-plan-review';
import { usePlanSelections } from '@/hooks/one-click-booking/use-plan-selections';
import { formatVenueStreetFromAddress } from '@/services/addressService';
import type { CustomerAddress, SmartPackage } from '@/types';
import type {
  BookingMode,
  OneClickDraft,
  OneClickEventDetails,
  UpdateEventDetail,
  WizardStep,
} from '@/types/one-click-booking';
import { withNextPath } from '@/utils/auth/auth-return';
import { emptyEventDetails } from '@/utils/one-click-booking/plan';
import {
  clearOneClickDraft,
  readOneClickDraft,
  saveOneClickDraft,
} from '@/utils/storefront/checkout-draft';

const startingStep = (draft: Partial<OneClickDraft> | null): WizardStep =>
  draft?.selections?.length && draft.step && draft.step < 4 ? draft.step : 1;

export function useOneClickBooking(defaultMode: BookingMode) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [searchParams] = useSearchParams();
  const { session } = useAuth();
  const draft = useMemo(() => readOneClickDraft<OneClickDraft>(), []);
  const urlMode = searchParams.get('mode');

  const [step, setStep] = useState<WizardStep>(() => startingStep(draft));
  const [mode, setMode] = useState<BookingMode>(
    urlMode === 'custom' || urlMode === 'smart'
      ? urlMode
      : draft?.mode ?? defaultMode,
  );
  const [details, setDetails] = useState<OneClickEventDetails>(() => ({
    ...emptyEventDetails(),
    ...draft?.details,
  }));
  const [savedAddress, setSavedAddress] = useState<CustomerAddress | null>(
    null,
  );

  const catalog = usePlanCatalog(searchParams.get('track') || 'all');
  const plan = usePlanSelections(draft, catalog.allServices);
  const { selections, smartPackageKey, smartPackageName } = plan;

  const snapshot = useMemo<OneClickDraft>(
    () => ({
      step,
      mode,
      smartPackageKey,
      smartPackageName,
      selections,
      details,
    }),
    [details, mode, selections, smartPackageKey, smartPackageName, step],
  );
  const review = usePlanReview({ plan: snapshot, savedAddress, setStep });

  // Fill in what the account knows, without touching what was typed.
  useEffect(() => {
    if (!session) return;
    setDetails(prev => ({
      ...prev,
      contactName: prev.contactName || session.user.name || '',
      contactPhone: prev.contactPhone || session.user.phone || '',
      contactEmail: prev.contactEmail || session.user.email || '',
    }));
  }, [session]);

  // Each step starts from its top, not from where the last button was.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  useEffect(() => {
    if (review.receipt) return;
    saveOneClickDraft({ ...snapshot, step: step === 4 ? 3 : step });
  }, [review.receipt, snapshot, step]);

  const updateDetail = useCallback<UpdateEventDetail>((field, value) => {
    setDetails(prev => ({ ...prev, [field]: value }));
  }, []);

  const selectPackage = (pkg: SmartPackage, customize: boolean) => {
    plan.applyPackage(pkg, customize);
    updateDetail('eventType', pkg.event_type || details.eventType);
    if (customize) {
      setMode('custom');
      message.success(t('planner.packageOpened', { name: pkg.name }));
    } else {
      setMode('smart');
      setStep(2);
    }
  };

  const selectSavedAddress = useCallback((address: CustomerAddress) => {
    setSavedAddress(address);
    setDetails(prev => ({
      ...prev,
      location: address.city,
      pincode: address.pincode,
      venueAddress: formatVenueStreetFromAddress(address),
      contactName: address.fullName || prev.contactName,
      contactPhone: address.mobileNumber || prev.contactPhone,
    }));
  }, []);

  const clearSavedAddress = useCallback(() => setSavedAddress(null), []);

  const checkAvailability = () => {
    if (selections.length === 0) {
      message.warning(t('planner.needService'));
      setStep(1);
    } else if (!details.eventDate) {
      message.warning(t('planner.needDate'));
    } else if (!details.location.trim()) {
      message.warning(t('planner.needCity'));
    } else {
      review.check(selections);
    }
  };

  const submit = () => {
    if (!session) {
      // The draft is already saved, so login can come straight back here.
      navigate(withNextPath(ROUTES.LOGIN, `${pathname}${search}`));
    } else if (
      !details.contactName.trim() ||
      details.contactPhone.trim().length < 8
    ) {
      message.warning(t('planner.needContact'));
      setStep(2);
    } else {
      review.submit();
    }
  };

  const removeItem = (itemId: string) => {
    const next = selections.filter(item => item.id !== itemId);
    plan.setSelections(next);
    if (next.length === 0) {
      review.reset();
      setStep(1);
    } else {
      review.check(next);
    }
  };

  const startOver = () => {
    clearOneClickDraft();
    review.reset();
    plan.clear();
    setDetails(emptyEventDetails());
    setSavedAddress(null);
    setStep(1);
  };

  const canOpenStep = (target: WizardStep): boolean =>
    target === 1 ||
    (target === 2 && selections.length > 0) ||
    (target === 3 && Boolean(review.previewData));

  return {
    step,
    setStep,
    canOpenStep,
    mode,
    setMode,
    catalog,
    plan,
    review,
    details,
    updateDetail,
    selectPackage,
    savedAddress,
    selectSavedAddress,
    clearSavedAddress,
    checkAvailability,
    submit,
    removeItem,
    startOver,
    isSignedIn: Boolean(session),
  };
}
