import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useTranslation } from 'react-i18next';
import { useMyPackages, useMyServices } from '@/hooks/vendor/use-my-catalog';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { bookingService } from '@/services';
import { formatPrice } from '@/utils/storefront/pricing';
import { vendorEarning } from '@/utils/vendor-bookings';

const EARNING_STATUSES = ['confirmed', 'in_progress', 'completed'];
const UPCOMING_STATUSES = ['confirmed', 'in_progress'];

const greetingKey = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'vendor.goodMorning';
  return hour < 17 ? 'vendor.goodAfternoon' : 'vendor.goodEvening';
};

export function useVendorDashboard() {
  const { t } = useTranslation();
  const vendorState = useMyVendor();
  const { vendor, vendorId } = vendorState;

  const bookingsQuery = useQuery({
    queryKey: ['vendor-bookings', vendorId],
    queryFn: async () => {
      const res = await bookingService.getVendorBookings(vendorId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(vendorId),
  });
  const servicesQuery = useMyServices(vendorId);
  const packagesQuery = useMyPackages(vendorId);

  const bookings = useMemo(
    () => bookingsQuery.data ?? [],
    [bookingsQuery.data],
  );

  const pendingRequests = useMemo(
    () => bookings.filter(b => b.status === 'pending_vendor_acceptance'),
    [bookings],
  );
  const upcomingBookings = useMemo(
    () =>
      bookings
        .filter(
          b =>
            UPCOMING_STATUSES.includes(b.status) &&
            !dayjs(b.eventDate).isBefore(dayjs(), 'day'),
        )
        .sort((a, b) => a.eventDate.localeCompare(b.eventDate)),
    [bookings],
  );
  const earnings = useMemo(
    () =>
      bookings
        .filter(b => EARNING_STATUSES.includes(b.status))
        .reduce((sum, b) => sum + vendorEarning(b), 0),
    [bookings],
  );

  const services = servicesQuery.data ?? [];
  const liveServices = services.filter(s => s.status === 'PUBLISHED').length;
  const draftServices = services.filter(s => s.status === 'DRAFT').length;
  const packagesCount = packagesQuery.data?.length ?? 0;
  const queries = [bookingsQuery, servicesQuery, packagesQuery];

  return {
    vendor,
    greeting: t(greetingKey(), {
      name: vendor?.businessName || vendor?.ownerName || t('vendor.partner'),
    }),
    metrics: [
      {
        key: 'earnings',
        label: t('vendor.yourEarnings'),
        value: formatPrice(earnings),
        hint: t('vendor.yourEarningsHint'),
        accent: true,
      },
      {
        key: 'pending',
        label: t('vendor.pendingRequests'),
        value: pendingRequests.length,
        hint: t('vendor.pendingRequestsHint'),
        accent: false,
      },
      {
        key: 'upcoming',
        label: t('vendor.upcomingEvents'),
        value: upcomingBookings.length,
        hint: t('vendor.upcomingEventsHint'),
        accent: false,
      },
      {
        key: 'bookings',
        label: t('vendor.totalBookings'),
        value: bookings.length,
        hint: t('vendor.totalBookingsHint'),
        accent: false,
      },
      {
        key: 'services',
        label: t('vendor.liveServices'),
        value: liveServices,
        hint: t('vendor.draftsAndPackages', {
          drafts: draftServices,
          packages: packagesCount,
        }),
        accent: false,
      },
    ],
    pendingRequests,
    upcomingBookings,
    liveServices,
    draftServices,
    packagesCount,
    isLoading: vendorState.isLoading || queries.some(query => query.isLoading),
    isError:
      (vendorState.isError && !vendor) ||
      queries.some(query => query.isError && !query.data),
    refetch: () => {
      vendorState.refetch();
      queries.forEach(query => {
        if (vendorId) void query.refetch();
      });
    },
  };
}
