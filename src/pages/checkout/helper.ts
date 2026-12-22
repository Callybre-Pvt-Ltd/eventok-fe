import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import dayjs, { type Dayjs } from 'dayjs';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { EVENT_TYPE_OPTIONS } from '@/constants/event-types';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { PINCODE_PATTERN, placeLabel } from '@/utils/locations/pincode';
import { withNextPath } from '@/utils/auth/auth-return';
import {
  clearCheckoutDraft,
  readCheckoutDraft,
  saveCheckoutDraft,
} from '@/utils/storefront/checkout-draft';
import { bookingService } from '@/services';
import {
  buildBookingAddressPayload,
  formatVenueStreetFromAddress,
} from '@/services/addressService';
import type { CustomerAddress } from '@/types';
import type { CatalogEventType } from '@/types/catalog';

export interface CheckoutForm {
  eventType: string;
  eventDate: string;
  eventTime: string;
  venue: string;
  city: string;
  state: string;
  pincode: string;
  guestCount: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  agreed: boolean;
}

export const NOTES_LIMIT = 2000;

export const isPastDay = (date: Dayjs): boolean =>
  date.isBefore(dayjs(), 'day');

/** What the first service in the cart is usually booked for. */
const SUGGESTED_EVENT_TYPE: Record<CatalogEventType, string> = {
  wedding: 'Wedding',
  birthday: 'Birthday',
  anniversary: 'Anniversary',
  'baby-shower': 'Baby Shower',
  corporate: 'Corporate Event',
  'home-decoration': 'Other',
};

export type CheckoutFieldKey =
  | 'eventDate'
  | 'venue'
  | 'city'
  | 'state'
  | 'pincode'
  | 'name'
  | 'phone'
  | 'agreed';

export const EMPTY_CHECKOUT_FORM: CheckoutForm = {
  eventType: '',
  eventDate: '',
  eventTime: '',
  venue: '',
  city: '',
  state: '',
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
  if (!form.state) {
    errors.state = 'storefront.checkoutStateRequired';
  }
  if (!PINCODE_PATTERN.test(form.pincode)) {
    errors.pincode = 'storefront.checkoutPincodeRequired';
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
  const { lines, totals, basket, isLoading, isError, retry } = useCartLines();
  const { session, isLoading: authLoading } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();

  const [form, setForm] = useState<CheckoutForm>(() => ({
    ...EMPTY_CHECKOUT_FORM,
    ...readCheckoutDraft<CheckoutForm>(),
  }));
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [selectedAddressObj, setSelectedAddressObj] =
    useState<CustomerAddress | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);
  const placingLockRef = useRef(false);

  // Prefill contact details from signed-in account when fields are still blank.
  useEffect(() => {
    if (!session) return;
    setForm(prev => ({
      ...prev,
      name: prev.name || session.user.name || '',
      email: prev.email || session.user.email || '',
      phone: prev.phone || session.user.phone || '',
    }));
  }, [session]);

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
        state: address.state,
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
  const eventType =
    form.eventType ||
    (lines[0] ? SUGGESTED_EVENT_TYPE[lines[0].service.eventType] : 'Other');

  /** The lock stops a double click from booking twice. */
  const placeOrder = useCallback(async () => {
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
        state: form.state,
        pincode: form.pincode,
      });

      const res = await bookingService.createConsolidatedBooking({
        source_mode: 'cart',
        event_type: eventType,
        event_date: form.eventDate,
        event_time: form.eventTime || null,
        address_id: addrPayload.address_id,
        address_snapshot: addrPayload.address_snapshot,
        venue_address: form.venue.trim().slice(0, 300) || null,
        location: placeLabel(form.city, form.state).slice(0, 255),
        pincode: form.pincode.trim().slice(0, 20) || null,
        guest_count:
          Number.isFinite(parsedGuests) && parsedGuests > 0
            ? parsedGuests
            : null,
        requirements: form.notes.trim().slice(0, NOTES_LIMIT) || null,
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
        setFailureMessage(res.error || t('storefront.checkoutFailed'));
        return;
      }

      const refCode = res.data.reference_code || bookingReference(res.data.id);
      setPlaced(true);
      clearCheckoutDraft();
      basket.clearCart();
      for (const queryKey of [
        ['customer-consolidated-bookings'],
        ['customer-bookings'],
        ['notifications'],
      ]) {
        void qc.invalidateQueries({ queryKey });
      }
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
  }, [
    basket,
    eventType,
    form,
    lines,
    navigate,
    qc,
    selectedAddressObj,
    session,
    t,
  ]);

  /** Sends signed-out customers to login, points at missing fields, then places the booking. */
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
      void placeOrder();
    },
    [form, isValid, lines.length, navigate, placeOrder, placing, session],
  );

  return {
    lines,
    totals,
    isLoading,
    isError,
    retry,
    form,
    setField,
    eventType,
    eventTypeOptions: EVENT_TYPE_OPTIONS.map(({ value, labelKey }) => ({
      value: value as string,
      label: t(labelKey),
    })),
    selectedAddressId,
    selectSavedAddress,
    clearSavedAddress,
    submit,
    fieldErrors: visibleErrors,
    isSignedIn: Boolean(session),
    hasTypedAddress: Boolean(form.venue.trim() || form.city.trim()),
    placed,
    placing: placing || authLoading,
    failureMessage,
  };
}
