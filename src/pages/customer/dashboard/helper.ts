import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import {
  Bell,
  Boxes,
  Compass,
  MessageSquare,
  SlidersHorizontal,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { useNotifications } from '@/hooks/notifications/use-notifications';
import { bookingService } from '@/services';

const CLOSED_STATUSES = new Set(['completed', 'cancelled', 'rejected']);
const RECENT_LIMIT = 5;

export interface DashboardLauncher {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
  open: () => void;
}

export function useCustomerDashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const isVendor = Boolean(session?.user.vendorId);

  const query = useQuery({
    queryKey: ['customer-bookings', userId],
    queryFn: async () => {
      const res = await bookingService.getCustomerBookings(userId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(userId),
  });
  const notifications = useNotifications();

  const bookings = query.data ?? [];
  const today = dayjs().startOf('day');
  const upcoming = bookings.filter(
    booking =>
      !CLOSED_STATUSES.has(booking.status) &&
      !dayjs(booking.eventDate).isBefore(today),
  ).length;
  const unread = (notifications.data ?? []).filter(n => !n.read).length;

  const launchers: DashboardLauncher[] = [
    {
      key: 'one-click',
      icon: Boxes,
      title: t('customer.oneClickTitle'),
      description: t('customer.oneClickDesc'),
      open: () => navigate(ROUTES.ONE_CLICK_BOOKING),
    },
    {
      key: 'shop',
      icon: Compass,
      title: t('customer.browseVendors'),
      description: t('customer.browseVendorsDesc'),
      open: () => navigate(ROUTES.SHOP),
    },
    {
      key: 'builder',
      icon: SlidersHorizontal,
      title: t('customer.customizeEventTitle'),
      description: t('customer.customizeEventDesc'),
      open: () => navigate(ROUTES.PACKAGE_BUILDER),
    },
    {
      key: 'notifications',
      icon: Bell,
      title: t('customer.notifications'),
      description:
        unread > 0
          ? t('customer.unreadNotifications', { count: unread })
          : t('customer.noNotifications'),
      open: () => navigate(ROUTES.CUSTOMER_NOTIFICATIONS),
    },
    {
      key: 'chat',
      icon: MessageSquare,
      title: t('customer.chatWithAdmin'),
      description: t('customer.chatDesc'),
      open: () => navigate(ROUTES.CUSTOMER_CHAT),
    },
    {
      key: 'vendor',
      icon: Store,
      title: isVendor
        ? t('customer.openVendorPortal')
        : t('customer.becomeVendor'),
      description: isVendor
        ? t('customer.openVendorPortalDesc')
        : t('customer.becomeVendorDesc'),
      open: () =>
        navigate(isVendor ? ROUTES.VENDOR_DASHBOARD : ROUTES.BECOME_VENDOR),
    },
  ];

  return {
    upcoming,
    launchers,
    isVendor,
    total: bookings.length,
    recentBookings: bookings.slice(0, RECENT_LIMIT),
    openBookings: () => navigate(ROUTES.CUSTOMER_BOOKINGS),
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
