import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService, vendorService } from '@/services';
import type { Booking, BookingStatus } from '@/types';

export const VENDOR_STATUS_FILTERS: (BookingStatus | 'all')[] = [
  'all',
  'pending_vendor_acceptance',
  'confirmed',
  'in_progress',
  'completed',
  'rejected',
  'cancelled',
];

export const REJECT_REASONS = [
  'Date unavailable / Already booked for this date',
  'Venue location outside serviceable range',
  'Capacity / decor inventory limit reached',
  'Customer special requests cannot be fulfilled',
  'Other reason',
];

export const BOOKING_STATUS_COLOR: Record<string, string> = {
  pending_vendor_acceptance: 'gold',
  payment_pending: 'orange',
  confirmed: 'green',
  in_progress: 'geekblue',
  completed: 'purple',
  rejected: 'red',
  cancelled: 'default',
};

const toNumber = (value: string | number | null | undefined): number => {
  if (value === null || value === undefined) return 0;
  return typeof value === 'number' ? value : Number(value) || 0;
};

export function getVendorStatusLabelKey(status: string): string {
  switch (status) {
    case 'pending_vendor_acceptance':
      return 'vendor.statusPendingAcceptance';
    case 'payment_pending':
      return 'vendor.statusPendingPayment';
    case 'confirmed':
      return 'vendor.statusConfirmed';
    case 'in_progress':
      return 'vendor.statusInProgress';
    case 'completed':
      return 'vendor.statusCompleted';
    case 'rejected':
      return 'vendor.statusRejected';
    case 'cancelled':
      return 'vendor.statusCancelled';
    default:
      return '';
  }
}

export function getPaymentBadgeMeta(paymentStatus?: string | null): {
  labelKey: string;
  color: string;
} {
  switch ((paymentStatus ?? '').toUpperCase()) {
    case 'SUCCESS':
      return { labelKey: 'vendor.paymentPaid', color: 'green' };
    case 'PENDING':
    case 'PROCESSING':
      return { labelKey: 'vendor.paymentPending', color: 'orange' };
    case 'REFUNDED':
      return { labelKey: 'vendor.paymentRefunded', color: 'purple' };
    case 'FAILED':
    case 'CANCELLED':
      return { labelKey: 'vendor.paymentFailed', color: 'red' };
    default:
      return { labelKey: 'vendor.paymentUnpaid', color: 'default' };
  }
}

export function getBookingAddressDisplay(b: Booking): {
  primaryLine: string;
  secondaryLine: string;
  recipientLine: string;
} {
  const snap = b.addressSnapshot;
  if (snap) {
    const primaryLine =
      snap.formattedAddress ||
      [snap.houseFlatNo, snap.streetArea, snap.landmark]
        .filter(Boolean)
        .join(', ');
    const secondaryLine = [snap.city, snap.state]
      .filter(Boolean)
      .join(', ')
      .concat(snap.pincode ? ` - ${snap.pincode}` : '');
    const recipientLine = [snap.fullName, snap.mobileNumber]
      .filter(Boolean)
      .join(' · ');
    return { primaryLine, secondaryLine, recipientLine };
  }
  return {
    primaryLine: b.eventLocation || b.city || '',
    secondaryLine: '',
    recipientLine: '',
  };
}

export function useVendorBookings() {
  const { t } = useTranslation();
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const userId = session?.user.id ?? '';
  const sessionVendorId = session?.user.vendorId ?? '';

  const vendorQuery = useQuery({
    queryKey: ['vendor-profile', userId],
    queryFn: () => vendorService.getVendorByUserId(userId),
    enabled: Boolean(userId) && !sessionVendorId,
  });
  const vendorId = sessionVendorId || vendorQuery.data?.data?.id || '';

  const query = useQuery({
    queryKey: ['vendor-bookings', vendorId],
    queryFn: async () => {
      const res = await bookingService.getVendorBookings(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });

  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>(
    'all',
  );
  const [search, setSearch] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [pendingActionId, setPendingActionId] = useState<string | null>(null);
  const [rejectTarget, setRejectTarget] = useState<Booking | null>(null);
  const [selectedReasonPreset, setSelectedReasonPreset] = useState(
    REJECT_REASONS[0],
  );
  const [customReasonNote, setCustomReasonNote] = useState('');

  const bookings = useMemo(() => query.data ?? [], [query.data]);

  const filteredBookings = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter(b => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (!term) return true;
      const addrText = getBookingAddressDisplay(b).primaryLine.toLowerCase();
      return (
        b.customerName?.toLowerCase().includes(term) ||
        b.serviceName?.toLowerCase().includes(term) ||
        b.consolidatedReference?.toLowerCase().includes(term) ||
        addrText.includes(term) ||
        String(b.id).toLowerCase().includes(term)
      );
    });
  }, [bookings, search, statusFilter]);

  const invalidateAllBookingQueries = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['vendor-bookings'] }),
      queryClient.invalidateQueries({ queryKey: ['vendor-dashboard'] }),
      queryClient.invalidateQueries({ queryKey: ['customer-bookings'] }),
      queryClient.invalidateQueries({
        queryKey: ['customer-consolidated-bookings'],
      }),
      queryClient.invalidateQueries({ queryKey: ['admin', 'bookings'] }),
    ]);
  };

  const acceptMutation = useMutation({
    mutationFn: async (bookingId: string) => {
      setPendingActionId(bookingId);
      const res = await bookingService.vendorAccept(bookingId);
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Failed to approve booking');
      }
      return res.data;
    },
    onSettled: () => setPendingActionId(null),
    onSuccess: async () => {
      message.success(t('vendor.approveSuccess'));
      await invalidateAllBookingQueries();
      setSelectedBooking(null);
    },
    onError: async (err: Error) => {
      message.error(err.message);
      await invalidateAllBookingQueries();
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({
      bookingId,
      reason,
    }: {
      bookingId: string;
      reason: string;
    }) => {
      setPendingActionId(bookingId);
      const res = await bookingService.vendorReject(bookingId, reason);
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Failed to reject booking');
      }
      return res.data;
    },
    onSettled: () => setPendingActionId(null),
    onSuccess: async () => {
      message.success(t('vendor.rejectSuccess'));
      setRejectTarget(null);
      setCustomReasonNote('');
      setSelectedBooking(null);
      await invalidateAllBookingQueries();
    },
    onError: async (err: Error) => {
      message.error(err.message);
      await invalidateAllBookingQueries();
    },
  });

  const approveBooking = async (bookingId: string) => {
    if (pendingActionId === bookingId) return;
    await acceptMutation.mutateAsync(bookingId);
  };

  const openReject = (booking: Booking) => {
    setSelectedReasonPreset(REJECT_REASONS[0]);
    setCustomReasonNote('');
    setRejectTarget(booking);
  };

  const closeReject = () => {
    setRejectTarget(null);
    setCustomReasonNote('');
  };

  const rejectReason = customReasonNote.trim()
    ? `${selectedReasonPreset}: ${customReasonNote.trim()}`
    : selectedReasonPreset;

  const confirmReject = async () => {
    if (!rejectTarget || !rejectReason.trim()) return;
    await rejectMutation.mutateAsync({
      bookingId: rejectTarget.id,
      reason: rejectReason.trim(),
    });
  };

  return {
    bookings: filteredBookings,
    isLoading:
      (!sessionVendorId && vendorQuery.isLoading) ||
      (Boolean(vendorId) && query.isLoading),
    isError: query.isError,
    error: query.error instanceof Error ? query.error.message : null,
    refetch: query.refetch,
    statusFilter,
    setStatusFilter,
    search,
    setSearch,
    selectedBooking,
    setSelectedBooking,
    pendingActionId,
    isAcceptPending: acceptMutation.isPending,
    isRejectPending: rejectMutation.isPending,
    approveBooking,
    rejectTarget,
    selectedReasonPreset,
    setSelectedReasonPreset,
    customReasonNote,
    setCustomReasonNote,
    rejectReason,
    openReject,
    closeReject,
    confirmReject,
    refundAmount: toNumber(rejectTarget?.advanceAmount),
  };
}
