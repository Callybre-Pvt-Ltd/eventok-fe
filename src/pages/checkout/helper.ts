import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useBodyScrollLock } from '@/hooks/use-body-scroll-lock';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { withNextPath } from '@/utils/auth/auth-return';
import { needsMobileCollection } from '@/utils/auth/post-auth';
import {
  clearCheckoutDraft,
  readCheckoutDraft,
  saveCheckoutDraft,
} from '@/utils/storefront/checkout-draft';
import { bookingService, catalogService } from '@/services';
import {
  buildBookingAddressPayload,
  formatVenueStreetFromAddress,
} from '@/services/addressService';
import type { CustomerAddress } from '@/types';

export interface CheckoutForm {
  eventType: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  city: string;
  pincode: string;
  guestCount: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  agreed: boolean;
}

export type CheckoutFieldKey =
  | 'eventDate'
  | 'venue'
  | 'city'
  | 'name'
  | 'phone'
  | 'agreed';

export const EMPTY_CHECKOUT_FORM: CheckoutForm = {
  eventType: 'Wedding',
  eventDate: '',
  eventTime: '',
  venue: '',
  city: '',
  pincode: '',
  guestCount: '',
  name: '',
  phone: '',
  email: '',
  notes: '',
  agreed: false,
};

/** Short, human-quotable reference derived from the real booking id. */
export function bookingReference(bookingId: string): string {
  return `EO${bookingId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
}

/** Counts actual digits so formatted numbers like `+91 98765-43210` validate accurately. */
export function countPhoneDigits(phone: string): number {
  return phone.replace(/\D/g, '').length;
}

/** Pure field-level checkout validator (used by UI and unit tests). */
export function validateCheckoutForm(
  form: CheckoutForm,
): Partial<Record<CheckoutFieldKey, string>> {
  const errors: Partial<Record<CheckoutFieldKey, string>> = {};
  if (!form.eventDate.trim()) {
    errors.eventDate = 'storefront.checkoutEventDateRequired';
  }
  if (!form.venue.trim()) {
    errors.venue = 'storefront.checkoutVenueRequired';
  }
  if (!form.city.trim()) {
    errors.city = 'storefront.checkoutCityRequired';
  }
  if (!form.name.trim()) {
    errors.name = 'storefront.checkoutNameRequired';
  }
  if (countPhoneDigits(form.phone) < 10) {
    errors.phone = 'storefront.checkoutPhoneRequired';
  }
  if (!form.agreed) {
    errors.agreed = 'storefront.checkoutTermsRequired';
  }
  return errors;
}

export function useCheckoutPage() {
  const { t } = useTranslation();
  const { lines, totals, basket } = useCartLines();
  const { session, isLoading: authLoading } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutForm>(() => ({
    ...EMPTY_CHECKOUT_FORM,
    ...(readCheckoutDraft<CheckoutForm>() ?? {}),
  }));
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [selectedAddressObj, setSelectedAddressObj] =
    useState<CustomerAddress | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const placingLockRef = useRef(false);

  useBodyScrollLock(confirming);

  // Enforce mandatory mobile number collection and prefill stored contact details.
  useEffect(() => {
    if (!session) return;
    if (needsMobileCollection(session.user)) {
      navigate(withNextPath(ROUTES.COMPLETE_PROFILE, ROUTES.CHECKOUT), {
        replace: true,
      });
      return;
    }
    setForm(prev => ({
      ...prev,
      name: prev.name || session.user.name || '',
      email: prev.email || session.user.email || '',
      phone: prev.phone || session.user.phone || '',
    }));
  }, [navigate, session]);

  const setField = useCallback(
    <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) => {
      setFailureMessage(null);
      setForm(prev => {
        const next = { ...prev, [key]: value };
        saveCheckoutDraft(next);
        return next;
      });
    },
    [],
  );

  const selectSavedAddress = useCallback((address: CustomerAddress) => {
    setSelectedAddressId(address.id);
    setSelectedAddressObj(address);
    setFailureMessage(null);
    setForm(prev => {
      const next: CheckoutForm = {
        ...prev,
        venue: formatVenueStreetFromAddress(address),
        city: address.city,
        pincode: address.pincode,
        name: address.fullName || prev.name,
        phone: address.mobileNumber || prev.phone,
      };
      saveCheckoutDraft(next);
      return next;
    });
  }, []);

  const clearSavedAddress = useCallback(() => {
    setSelectedAddressId(null);
    setSelectedAddressObj(null);
  }, []);

  const allFieldErrors = useMemo(() => validateCheckoutForm(form), [form]);
  const visibleErrors = useMemo(
    () => (submitAttempted ? allFieldErrors : {}),
    [allFieldErrors, submitAttempted],
  );
  const isValid = Object.keys(allFieldErrors).length === 0;
  const error = submitAttempted && !isValid;

  /** Step 1: ensure signed-in and validate required fields before confirmation modal. */
  const submit = useCallback(
    (event?: { preventDefault?: () => void }) => {
      event?.preventDefault?.();

      if (placingLockRef.current || placing || lines.length === 0) return;

      if (!session) {
        saveCheckoutDraft(form);
        navigate(withNextPath(ROUTES.LOGIN, ROUTES.CHECKOUT));
        return;
      }

      if (!isValid) {
        setSubmitAttempted(true);
        setFailureMessage(null);
        requestAnimationFrame(() => {
          const firstErrorEl = document.querySelector<HTMLElement>(
            '[data-field-error="true"]',
          );
          if (firstErrorEl) {
            firstErrorEl.scrollIntoView({
              behavior: 'smooth',
              block: 'center',
            });
            const focusTarget = firstErrorEl.querySelector<HTMLElement>(
              'input, textarea, button',
            );
            focusTarget?.focus({ preventScroll: true });
          }
        });
        return;
      }

      setSubmitAttempted(false);
      setFailureMessage(null);
      setConfirming(true);
    },
    [form, isValid, lines.length, navigate, placing, session],
  );

  /** Step 2: confirm modal submission -> call consolidated booking endpoint with duplicate lock. */
  const confirmOrder = useCallback(async () => {
    if (placingLockRef.current || !session?.user?.id || lines.length === 0) {
      return;
    }

    placingLockRef.current = true;
    setPlacing(true);
    setFailureMessage(null);

    try {
      const parsedGuests = Number.parseInt(form.guestCount.trim(), 10);
      const addrPayload = buildBookingAddressPayload(selectedAddressObj, {
        fullName: form.name,
        mobileNumber: form.phone,
        venueAddress: form.venue,
        city: form.city,
        pincode: form.pincode,
      });

      const res = await bookingService.createConsolidatedBooking({
        source_mode: 'cart',
        event_type: form.eventType.trim() || 'Wedding',
        event_date: form.eventDate,
        event_time: form.eventTime || null,
        address_id: addrPayload.address_id,
        address_snapshot: addrPayload.address_snapshot,
        venue_address: form.venue.trim().slice(0, 300) || null,
        location: form.city.trim().slice(0, 255),
        pincode: form.pincode.trim().slice(0, 20) || null,
        guest_count:
          Number.isFinite(parsedGuests) && parsedGuests > 0
            ? parsedGuests
            : null,
        requirements: form.notes.trim().slice(0, 2000) || null,
        contact_name: form.name.trim().slice(0, 255) || null,
        contact_phone: form.phone.trim().slice(0, 255) || null,
        contact_email: form.email.trim().slice(0, 255) || null,
        items: lines.map(line => ({
          service_id: line.service.id,
          addons: line.addons?.length
            ? line.addons.map(a => ({
                addon_id: a.addonId,
                quantity: a.quantity,
              }))
            : undefined,
          customizations: line.customization
            ? {
                image_id: line.customization.imageId,
                combination_name: line.customization.combinationName,
                selections: line.customization.selections,
                preview_url: line.customization.previewUrl.startsWith('http')
                  ? line.customization.previewUrl
                  : undefined,
                disclaimer_acknowledged: true,
              }
            : undefined,
        })),
      });

      if (res.error || !res.data) {
        const errMsg = res.error || 'We could not place this booking.';
        setFailureMessage(errMsg);
        message.error(errMsg);
        return;
      }

      const refCode = res.data.reference_code || bookingReference(res.data.id);
      setConfirming(false);
      setBookingId(refCode);
      clearCheckoutDraft();
      basket.clearCart();
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['customer-consolidated-bookings'] }),
        qc.invalidateQueries({ queryKey: ['customer-bookings'] }),
        qc.invalidateQueries({ queryKey: ['vendor-bookings'] }),
        qc.invalidateQueries({ queryKey: ['vendor-dashboard'] }),
        qc.invalidateQueries({ queryKey: ['admin', 'bookings'] }),
      ]);
      message.success(t('storefront.checkoutSuccessTitle'));
      navigate(
        `${ROUTES.CUSTOMER_BOOKINGS}?confirmed=${encodeURIComponent(refCode)}`,
        {
          state: { confirmedBooking: res.data },
        },
      );
    } finally {
      placingLockRef.current = false;
      setPlacing(false);
    }
  }, [basket, form, lines, navigate, qc, selectedAddressObj, session, t]);

  const serviceIds = lines.map(l => l.service.id);
  const firstCategorySlug = lines[0]?.service.categorySlug;
  const { data: rawRecommendations } = useQuery({
    queryKey: ['storefront', 'checkout-recommendations', serviceIds],
    queryFn: async () =>
      (
        await catalogService.getBatchRecommendations(
          serviceIds,
          4,
          firstCategorySlug,
        )
      ).data ?? [],
    enabled: serviceIds.length > 0,
    placeholderData: keepPreviousData,
  });
  const recommendations = (rawRecommendations ?? []).filter(
    rec => !basket.cart.some(line => line.serviceSlug === rec.service.slug),
  );

  return {
    lines,
    totals,
    recommendations,
    form,
    setField,
    selectedAddressId,
    selectedAddressObj,
    selectSavedAddress,
    clearSavedAddress,
    submit,
    error,
    fieldErrors: visibleErrors,
    bookingId,
    isValid,
    isSignedIn: Boolean(session),
    authLoading,
    confirming,
    confirmOrder,
    placing,
    failureMessage,
    cancelConfirm: () => {
      if (!placingLockRef.current) setConfirming(false);
    },
  };
}
