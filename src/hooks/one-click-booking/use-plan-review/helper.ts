import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { bookingService } from '@/services';
import { buildBookingAddressPayload } from '@/services/addressService';
import type { ConsolidatedBooking, CustomerAddress } from '@/types';
import type { OneClickDraft, WizardStep } from '@/types/one-click-booking';
import { placeLabel } from '@/utils/locations/pincode';
import { planKey, toBookingItems } from '@/utils/one-click-booking/plan';
import { clearOneClickDraft } from '@/utils/storefront/checkout-draft';

interface PlanReviewParams {
  plan: OneClickDraft;
  savedAddress: CustomerAddress | null;
  setStep: (step: WizardStep) => void;
}

/** Checks the plan with the vendors' calendars, then sends it. */
export function usePlanReview({
  plan,
  savedAddress,
  setStep,
}: PlanReviewParams) {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { details, selections, step } = plan;
  const [receipt, setReceipt] = useState<ConsolidatedBooking | null>(null);

  // The answer only counts for the exact plan it was asked about, so the plan is the key.
  const previewQuery = useQuery({
    queryKey: ['one-click', 'preview', planKey(selections, details)],
    enabled: step === 3 && selections.length > 0,
    retry: false,
    queryFn: async () => {
      const res = await bookingService.previewConsolidatedBooking({
        event_date: details.eventDate || null,
        event_type: details.eventType,
        location: placeLabel(details.city, details.state) || null,
        guest_count: details.guestCount,
        items: toBookingItems(selections),
      });
      if (res.error || !res.data) {
        throw new Error(res.error ?? t('planner.checkFailed'));
      }
      return res.data;
    },
  });

  const submitMutation = useMutation({
    mutationFn: async () => {
      const address = buildBookingAddressPayload(savedAddress, {
        fullName: details.contactName,
        mobileNumber: details.contactPhone,
        venueAddress: details.venueAddress,
        city: details.city,
        state: details.state,
        pincode: details.pincode,
      });
      const res = await bookingService.createConsolidatedBooking({
        source_mode: plan.smartPackageKey ? 'smart_package' : 'custom_event',
        smart_package_key: plan.smartPackageKey,
        smart_package_name: plan.smartPackageName,
        event_type: details.eventType,
        event_date: details.eventDate,
        event_time: details.eventTime || null,
        address_id: address.address_id,
        address_snapshot: address.address_snapshot,
        venue_address: details.venueAddress.trim() || null,
        location: placeLabel(details.city, details.state),
        pincode: details.pincode.trim() || null,
        guest_count: details.guestCount,
        budget: details.budget,
        requirements: details.requirements.trim() || null,
        contact_name: details.contactName.trim() || null,
        contact_phone: details.contactPhone.trim() || null,
        contact_email: details.contactEmail.trim() || null,
        items: toBookingItems(selections),
      });
      if (res.error || !res.data) {
        throw new Error(res.error ?? t('storefront.checkoutFailed'));
      }
      return res.data;
    },
    onSuccess: created => {
      clearOneClickDraft();
      setReceipt(created);
      setStep(4);
      void Promise.all([
        qc.invalidateQueries({ queryKey: ['customer-consolidated-bookings'] }),
        qc.invalidateQueries({ queryKey: ['customer-bookings'] }),
        qc.invalidateQueries({ queryKey: ['vendor-bookings'] }),
      ]);
    },
    onError: (err: Error) => {
      message.error(err.message);
    },
  });

  return {
    preview: previewQuery.data ?? null,
    isChecking: previewQuery.isFetching,
    checkError: previewQuery.error?.message ?? null,
    checkAgain: () => void previewQuery.refetch(),
    submit: () => submitMutation.mutate(),
    isSubmitting: submitMutation.isPending,
    receipt,
    reset: () => setReceipt(null),
  };
}
