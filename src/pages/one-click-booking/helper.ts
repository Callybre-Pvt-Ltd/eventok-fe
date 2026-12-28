import { useCallback, useEffect, useMemo, useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import { usePlanReview } from '@/hooks/one-click-booking/use-plan-review';
import { usePlanSelections } from '@/hooks/one-click-booking/use-plan-selections';
import { useBasket } from '@/hooks/storefront/use-basket';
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
import { needsMobileCollection } from '@/utils/auth/post-auth';
import {
  contactErrors,
  emptyEventDetails,
  eventErrors,
  isClean,
  rememberPlace,
  type EventErrors,
} from '@/utils/one-click-booking/event-details';
import {
  clearOneClickDraft,
  readOneClickDraft,
  saveOneClickDraft,
} from '@/utils/storefront/checkout-draft';

/** Never lands on a step whose earlier answers are missing or out of date. */
const startingStep = (
  draft: Partial<OneClickDraft> | null,
  eventDate: string,
): WizardStep => {
  const details = { ...emptyEventDetails(), ...draft?.details, eventDate };
  if (!draft?.step || !isClean(eventErrors(details))) return 1;
  if (draft.step >= 3) return draft.selections?.length ? 3 : 2;
  return draft.step;
};

const scrollToFirstError = () =>
  window.requestAnimationFrame(() =>
    document
      .querySelector('[data-field-error="true"]')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
  );

export function useOneClickBooking(defaultMode: BookingMode) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [searchParams] = useSearchParams();
  const { session } = useAuth();
  const { eventDate, setEventDate } = useBasket();
  const draft = useMemo(() => readOneClickDraft<OneClickDraft>(), []);
  const urlMode = searchParams.get('mode');

  const [step, setStep] = useState<WizardStep>(() =>
    startingStep(draft, eventDate),
  );
  // A link that names a way of choosing wins over what was open last time.
  const [mode, setMode] = useState<BookingMode>(
    urlMode === 'custom' || urlMode === 'smart'
      ? urlMode
      : defaultMode === 'custom'
      ? 'custom'
      : draft?.mode ?? defaultMode,
  );
  const [typed, setDetails] = useState<OneClickEventDetails>(() => ({
    ...emptyEventDetails(),
    ...draft?.details,
  }));
  const details = useMemo(() => ({ ...typed, eventDate }), [typed, eventDate]);
  const [savedAddress, setSavedAddress] = useState<CustomerAddress | null>(
    null,
  );

  const [errors, setErrors] = useState<EventErrors>({});

  const catalog = usePlanCatalog(details, searchParams.get('track') || 'all');
  const plan = usePlanSelections(draft);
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

  const updateDetail = useCallback<UpdateEventDetail>(
    (field, value) => {
      if (field === 'eventDate') setEventDate(String(value));
      setDetails(prev => ({ ...prev, [field]: value }));
      setErrors(prev => ({ ...prev, [field]: undefined }));
      // A saved address belongs to its own city.
      if (field === 'city' || field === 'state') setSavedAddress(null);
    },
    [setEventDate],
  );

  /** Shows what is missing and says whether the customer may go on. */
  const passes = (found: EventErrors): boolean => {
    setErrors(found);
    if (isClean(found)) return true;
    scrollToFirstError();
    return false;
  };

  const saveEvent = () => {
    if (!passes(eventErrors(details))) return;
    rememberPlace(details);
    setStep(2);
  };

  const selectPackage = (pkg: SmartPackage, customize: boolean) => {
    plan.applyPackage(pkg, customize);
    if (customize) {
      setMode('custom');
      message.info(
        t(
          Number(pkg.savings) > 0
            ? 'planner.packageOpenedFullPrice'
            : 'planner.packageOpened',
          { name: pkg.name },
        ),
      );
    } else {
      setMode('smart');
      setStep(3);
    }
  };

  const selectSavedAddress = (address: CustomerAddress) => {
    if (
      address.city.trim().toLowerCase() !== details.city.trim().toLowerCase()
    ) {
      message.info(t('planner.cityFromAddress', { city: address.city }));
    }
    setSavedAddress(address);
    setErrors({});
    setDetails(prev => ({
      ...prev,
      city: address.city,
      state: address.state,
      pincode: address.pincode,
      venueAddress: formatVenueStreetFromAddress(address),
      contactName: address.fullName || prev.contactName,
      contactPhone: address.mobileNumber || prev.contactPhone,
    }));
  };

  const clearSavedAddress = useCallback(() => setSavedAddress(null), []);

  const submit = () => {
    if (!session) {
      // The draft is already saved, so login can come straight back here.
      navigate(withNextPath(ROUTES.LOGIN, `${pathname}${search}`));
    } else if (needsMobileCollection(session.user)) {
      navigate(withNextPath(ROUTES.COMPLETE_PROFILE, `${pathname}${search}`));
    } else if (!isClean(eventErrors(details))) {
      // The date in the top bar was removed after the first step.
      setErrors(eventErrors(details));
      setStep(1);
    } else if (passes(contactErrors(details))) {
      review.submit();
    }
  };

  const removeItem = (itemId: string) => {
    const next = selections.filter(item => item.id !== itemId);
    plan.setSelections(next);
    if (next.length === 0) setStep(2);
  };

  const startOver = () => {
    clearOneClickDraft();
    review.reset();
    plan.clear();
    setDetails(emptyEventDetails());
    setEventDate('');
    setSavedAddress(null);
    setErrors({});
    setStep(1);
  };

  const canOpenStep = (target: WizardStep): boolean =>
    target === 1 ||
    (isClean(eventErrors(details)) && (target === 2 || selections.length > 0));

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
    errors,
    updateDetail,
    saveEvent,
    selectPackage,
    savedAddress,
    selectSavedAddress,
    clearSavedAddress,
    submit,
    removeItem,
    startOver,
    isSignedIn: Boolean(session),
  };
}
