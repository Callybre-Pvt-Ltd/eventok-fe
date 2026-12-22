import { useCallback, useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import {
  notificationsQueryKey,
  useNotifications,
} from '@/hooks/notifications/use-notifications';
import { notificationService } from '@/services';
import type { Notification, UserRole } from '@/types';

const BOOKING_TYPES = new Set([
  'BOOKING_REQUESTED',
  'BOOKING_CONFIRMED',
  'BOOKING_REJECTED',
  'BOOKING_CANCELLED',
  'BOOKING_RESCHEDULED',
  'BOOKING_REMINDER',
]);

/** A decision on the application also changes what the signed-in vendor may do. */
const VENDOR_DECISION_ROUTE: Record<string, string> = {
  VENDOR_APPROVED: ROUTES.VENDOR_DASHBOARD,
  VENDOR_REJECTED: ROUTES.BECOME_VENDOR,
};

const BOOKINGS_ROUTE: Record<UserRole, string> = {
  super_admin: ROUTES.ADMIN_BOOKINGS,
  admin: ROUTES.ADMIN_BOOKINGS,
  vendor: ROUTES.VENDOR_BOOKINGS,
  customer: ROUTES.CUSTOMER_BOOKINGS,
};

/** Where tapping a notification should land, or null when it has no destination. */
export function notificationTarget(
  notification: Notification,
  role: UserRole,
): string | null {
  if (notification.type === 'VENDOR_APPLICATION_SUBMITTED') {
    const vendorId = notification.data?.vendor_id;
    return typeof vendorId === 'string'
      ? `${ROUTES.ADMIN_VENDORS}?review=${vendorId}`
      : ROUTES.ADMIN_VENDORS;
  }
  const decisionRoute = VENDOR_DECISION_ROUTE[notification.type];
  if (decisionRoute) return decisionRoute;
  if (!BOOKING_TYPES.has(notification.type)) return null;
  return BOOKINGS_ROUTE[role] ?? null;
}

const POLL_INTERVAL_MS = 60_000;

export function useNotificationBell(role: UserRole) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { refreshSession } = useAuth();
  const [open, setOpen] = useState(false);
  const query = useNotifications({ refetchInterval: POLL_INTERVAL_MS });
  const { userId } = query;

  const invalidate = useCallback(
    () =>
      queryClient.invalidateQueries({
        queryKey: notificationsQueryKey(userId),
      }),
    [queryClient, userId],
  );

  const markRead = useMutation({
    mutationFn: (id: string) => notificationService.markRead(id),
    onSuccess: invalidate,
  });

  const markAll = useMutation({
    mutationFn: () => notificationService.markAllRead(),
    onSettled: invalidate,
  });

  const notifications = useMemo(() => query.data ?? [], [query.data]);
  const unreadCount = notifications.filter(item => !item.read).length;

  const openNotification = useCallback(
    (notification: Notification) => {
      setOpen(false);
      if (!notification.read) markRead.mutate(notification.id);
      if (VENDOR_DECISION_ROUTE[notification.type]) void refreshSession();
      const target = notificationTarget(notification, role);
      if (target) navigate(target);
    },
    [markRead, navigate, refreshSession, role],
  );

  const markAllRead = useCallback(() => {
    if (unreadCount > 0) markAll.mutate();
  }, [markAll, unreadCount]);

  return {
    notifications,
    unreadCount,
    isLoading: query.isLoading,
    open,
    setOpen,
    openNotification,
    markAllRead,
    role,
  };
}
