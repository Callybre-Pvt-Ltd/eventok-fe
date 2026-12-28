import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService, paymentService } from '@/services';
import type { Booking, ServiceResponse } from '@/types';
import {
  canChange,
  canPay,
  canReview,
  isAdvancePaid,
  needsAnotherVendor,
} from '@/utils/customer-bookings';

export type BookingDialog = 'cancel' | 'reschedule' | 'review';

export const REVIEW_COMMENT_LIMIT = 2000;

/** The payment is confirmed by the gateway a moment after checkout closes. */
const PAYMENT_SETTLE_MS = 5_000;

export const isDateUnavailable = (date: Dayjs): boolean =>
  !date.isAfter(dayjs(), 'day');

const unwrap = async <T>(request: Promise<ServiceResponse<T>>) => {
  const res = await request;
  if (res.error) throw new Error(res.error);
  return res.data;
};

export function useBookingActions(booking: Booking) {
  const { t } = useTranslation();
  const { session } = useAuth();
  const queryClient = useQueryClient();

  const [dialog, setDialog] = useState<BookingDialog | null>(null);
  const [newDate, setNewDate] = useState<Dayjs | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewed, setReviewed] = useState(false);

  const refresh = () => {
    for (const queryKey of [
      ['customer-bookings'],
      ['customer-consolidated-bookings'],
      ['payments'],
    ]) {
      void queryClient.invalidateQueries({ queryKey });
    }
  };

  const closeDialog = () => setDialog(null);

  const openDialog = (next: BookingDialog) => {
    setNewDate(null);
    setRating(0);
    setComment('');
    setDialog(next);
  };

  const onError = (error: Error) => {
    message.error(error.message);
    refresh();
  };

  const payMutation = useMutation({
    mutationFn: () =>
      unwrap(
        paymentService.openCheckout({
          bookingId: booking.id,
          name: session?.user.name,
          email: session?.user.email,
          onSuccess: () => {
            message.success(t('customer.paymentReceived'));
            refresh();
            setTimeout(refresh, PAYMENT_SETTLE_MS);
          },
        }),
      ),
    onSuccess: result => {
      if (result && !result.configured) {
        message.info(t('customer.paymentUnavailable'));
      }
    },
    onError,
  });

  const cancelMutation = useMutation({
    mutationFn: () =>
      unwrap(bookingService.updateStatus(booking.id, 'cancelled')),
    onSuccess: () => {
      message.success(t('customer.cancelSuccess'));
      closeDialog();
      refresh();
    },
    onError,
  });

  const rescheduleMutation = useMutation({
    mutationFn: (date: Dayjs) =>
      unwrap(bookingService.reschedule(booking.id, date.format('YYYY-MM-DD'))),
    onSuccess: () => {
      message.success(t('customer.rescheduleSuccess'));
      closeDialog();
      refresh();
    },
    onError,
  });

  const reviewMutation = useMutation({
    mutationFn: () =>
      unwrap(
        bookingService.createReview(booking.id, {
          rating,
          comment: comment.trim() || undefined,
        }),
      ),
    onSuccess: () => {
      message.success(t('customer.reviewSuccess'));
      setReviewed(true);
      closeDialog();
    },
    onError: (error: Error) => message.error(error.message),
  });

  return {
    showPay: canPay(booking),
    showChange: canChange(booking),
    showReview: canReview(booking) && !reviewed,
    showFindAnother: needsAnotherVendor(booking),
    advancePaid: isAdvancePaid(booking.paymentStatus),
    dialog,
    openDialog,
    closeDialog,
    newDate,
    setNewDate,
    canReschedule:
      newDate !== null && !newDate.isSame(dayjs(booking.eventDate), 'day'),
    rating,
    setRating,
    comment,
    setComment,
    pay: () => payMutation.mutate(),
    isPaying: payMutation.isPending,
    cancel: () => cancelMutation.mutate(),
    isCancelling: cancelMutation.isPending,
    reschedule: () => {
      if (newDate) rescheduleMutation.mutate(newDate);
    },
    isRescheduling: rescheduleMutation.isPending,
    submitReview: () => reviewMutation.mutate(),
    isReviewing: reviewMutation.isPending,
  };
}
