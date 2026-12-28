import { useState } from 'react';
import { FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { bookingService } from '@/services';
import type { Booking } from '@/types';

export const BOOKING_STATUS_FILTERS = [
  FILTER_ALL,
  'PENDING_VENDOR_ACCEPTANCE',
  'PENDING_PAYMENT',
  'CONFIRMED',
  'IN_PROGRESS',
  'COMPLETED',
  'DISPUTED',
  'REJECTED',
  'CANCELLED',
];

const optional = (value: string) => (value === FILTER_ALL ? undefined : value);

export function useAdminBookings() {
  const [search, setSearch] = useState('');
  const [vendorId, setVendorId] = useState(FILTER_ALL);
  const [status, setStatus] = useState(FILTER_ALL);
  const [selected, setSelected] = useState<Booking | null>(null);
  const q = useDebouncedValue(search).trim();
  const { vendorOptions } = useAdminVendorList();

  const table = useAdminTable<Booking>({
    queryKey: 'admin-bookings',
    filters: { q, vendorId, status },
    fetchPage: async page => {
      const res = await bookingService.getAdminBookings({
        page,
        q: q || undefined,
        vendorId: optional(vendorId),
        status: optional(status),
      });
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
  });

  return {
    table,
    search,
    setSearch,
    vendorId,
    setVendorId,
    vendorOptions,
    status,
    setStatus,
    selected,
    setSelected,
  };
}
