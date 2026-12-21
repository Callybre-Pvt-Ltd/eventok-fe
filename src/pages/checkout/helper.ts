import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useBodyScrollLock } from '@/hooks/use-body-scroll-lock';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { withNextPath } from '@/utils/auth/auth-return';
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

const EMPTY_FORM: CheckoutForm = {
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
function bookingReference(bookingId: string): string {
  return `EO${bookingId.replace(/-/g, '').slice(0, 8).toUpperCase()}`;
}

export function useCheckoutPage() {
  const { lines, totals, basket } = useCartLines();
  const { session, isLoading: authLoading } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();
  // Restore anything typed before the visitor was sent off to sign in.
  const [form, setForm] = useState<CheckoutForm>(() => ({
    ...EMPTY_FORM,
    ...(readCheckoutDraft<CheckoutForm>() ?? {}),
  }));
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [selectedAddressObj, setSelectedAddressObj] =
    useState<CustomerAddress | null>(null);
  const [error, setError] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [failureMessage, setFailureMessage] = useState<string | null>(null);

  useBodyScrollLock(confirming);

  // Prefill contact details from the signed-in account, without clobbering edits.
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
    <K extends keyof CheckoutForm>(key: K, value: CheckoutForm[K]) =>
      setForm(prev => {
        const next = { ...prev, [key]: value };
        saveCheckoutDraft(next);
        return next;
      }),
    [],
  );

  const selectSavedAddress = useCallback((address: CustomerAddress) => {
    setSelectedAddressId(address.id);
    setSelectedAddressObj(address);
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

  const isValid =
    Boolean(form.eventDate) &&
    Boolean(form.eventTime) &&
    form.venue.trim().length > 0 &&
    form.city.trim().length > 0 &&
    form.name.trim().length > 0 &&
    form.phone.trim().length >= 10 &&
    form.agreed;

  /** Step 1: sign in if needed, then validate before anything is confirmed. */
  const submit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();

      // Auth comes first. Blocking on a half-filled form here made the button look
      // dead, because the validation message sits far below the summary card.
      // Whatever has been typed is kept and restored on the way back.
      if (!session) {
        saveCheckoutDraft(form);
        navigate(withNextPath(ROUTES.LOGIN, ROUTES.CHECKOUT));
        return;
      }

      if (!isValid) {
        setError(true);
        return;
      }
      setError(false);
      setConfirming(true);
    },
    [form, isValid, navigate, session],
  );

  /** Step 2: the visitor confirmed the review modal — place the order.
   *
   * Each cart line becomes a real direct booking, which is what puts the job in the
   * vendor's Bookings queue and notifies them (and the Admins). A line that the API
   * rejects is reported instead of being swallowed, so nobody leaves the page believing
   * a booking exists when it does not.
   */
  const confirmOrder = useCallback(async () => {
    if (!session?.user?.id || lines.length === 0) return;
    setConfirming(false);
    setPlacing(true);
    setFailureMessage(null);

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
      venue_address: form.venue.trim() || null,
      location: form.city.trim(),
      pincode: form.pincode.trim() || null,
      guest_count:
        Number.isFinite(parsedGuests) && parsedGuests > 0 ? parsedGuests : null,
      requirements: form.notes.trim() || null,
      contact_name: form.name.trim() || null,
      contact_phone: form.phone.trim() || null,
      contact_email: form.email.trim() || null,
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

    setPlacing(false);

    if (res.error || !res.data) {
      setFailureMessage(res.error || 'We could not place this booking.');
      return;
    }

    setBookingId(res.data.reference_code || bookingReference(res.data.id));
    clearCheckoutDraft();
    basket.clearCart();
    void Promise.all([
      qc.invalidateQueries({ queryKey: ['customer-consolidated-bookings'] }),
      qc.invalidateQueries({ queryKey: ['customer-bookings'] }),
      qc.invalidateQueries({ queryKey: ['vendor-bookings'] }),
    ]);
  }, [basket, form, lines, qc, selectedAddressObj, session]);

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
    selectSavedAddress,
    clearSavedAddress,
    submit,
    error,
    bookingId,
    isValid,
    isSignedIn: Boolean(session),
    authLoading,
    confirming,
    confirmOrder,
    placing,
    failureMessage,
    cancelConfirm: () => setConfirming(false),
  };
}
