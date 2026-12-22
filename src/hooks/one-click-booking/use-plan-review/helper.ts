import { useCallback, useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { bookingService } from '@/services';
import { buildBookingAddressPayload } from '@/services/addressService';
import type {
  ConsolidatedBooking,
  ConsolidatedPreviewResponse,
  CustomerAddress,
} from '@/types';
import type {
  OneClickDraft,
  OneClickSelection,
  WizardStep,
} from '@/types/one-click-booking';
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
  const [preview, setPreview] = useState<{
    key: string;
    data: ConsolidatedPreviewResponse;
  } | null>(null);
  const [receipt, setReceipt] = useState<ConsolidatedBooking | null>(null);

  // An availability answer only counts for the exact plan it was asked about.
  const previewData =
    preview?.key === planKey(selections, details) ? preview.data : null;

  const previewMutation = useMutation({
    mutationFn: async (items: OneClickSelection[]) => {
      const res = await bookingService.previewConsolidatedBooking({
        event_date: details.eventDate || null,
        event_type: details.eventType || 'Wedding',
        location: details.location.trim() || null,
        guest_count: details.guestCount,
        items: toBookingItems(items),
      });
      if (res.error || !res.data) {
        throw new Error(res.error ?? t('planner.checkFailed'));
      }
      return { key: planKey(items, details), data: res.data };
    },
    onSuccess: result => {
      setPreview(result);
      setStep(3);
    },
    onError: (err: Error) => {
      // Back to the details, where the check can be started again.
      setStep(2);
      message.error(err.message);
    },
  });

  // Coming back from login lands on the review, which needs a fresh answer.
  useEffect(() => {
    if (
      step === 3 &&
      !previewData &&
      !previewMutation.isPending &&
      selections.length > 0
    ) {
      previewMutation.mutate(selections);
    }
  }, [previewData, previewMutation, selections, step]);

  const submitMutation = useMutation({
    mutationFn: async () => {
      const address = buildBookingAddressPayload(savedAddress, {
        fullName: details.contactName,
        mobileNumber: details.contactPhone,
        venueAddress: details.venueAddress,
        city: details.location,
        pincode: details.pincode,
      });
      const res = await bookingService.createConsolidatedBooking({
        source_mode: plan.mode === 'smart' ? 'smart_package' : 'custom_event',
        smart_package_key: plan.smartPackageKey,
        smart_package_name: plan.smartPackageName,
        event_type: details.eventType || 'Wedding',
        event_date: details.eventDate,
        event_time: details.eventTime || null,
        address_id: address.address_id,
        address_snapshot: address.address_snapshot,
        venue_address: details.venueAddress.trim() || null,
        location: details.location.trim(),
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

  const reset = useCallback(() => {
    setPreview(null);
    setReceipt(null);
  }, []);

  return {
    previewData,
    check: previewMutation.mutate,
    isChecking: previewMutation.isPending,
    submit: () => submitMutation.mutate(),
    isSubmitting: submitMutation.isPending,
    receipt,
    reset,
  };
}
