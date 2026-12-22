import { useState } from 'react';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';
import { notificationTarget } from '@/components/global/notification-bell/helper';
import { useAuth } from '@/hooks/auth/use-auth';
import {
  notificationsQueryKey,
  useNotifications,
} from '@/hooks/notifications/use-notifications';
import { notificationService } from '@/services';
import type { Notification } from '@/types';

export const NOTIFICATIONS_PAGE_SIZE = 15;

export function useCustomerNotifications() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const [page, setPage] = useState(1);
  const recent = useNotifications();

  const query = useQuery({
    queryKey: [...notificationsQueryKey(userId), 'page', page],
    queryFn: async () => {
      const res = await notificationService.listPage(
        userId,
        page,
        NOTIFICATIONS_PAGE_SIZE,
      );
      if (res.error || !res.data) throw new Error(res.error ?? '');
      return res.data;
    },
    enabled: Boolean(userId),
    placeholderData: keepPreviousData,
  });

  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: notificationsQueryKey(userId) });

  const markRead = useMutation({
    mutationFn: (id: string) => notificationService.markRead(id),
    onSettled: invalidate,
  });

  const markAll = useMutation({
    mutationFn: async () => {
      const res = await notificationService.markAllRead();
      if (res.error) throw new Error(res.error);
    },
    onError: (error: Error) => message.error(error.message),
    onSettled: invalidate,
  });

  const targetOf = (notification: Notification) =>
    notificationTarget(notification, 'customer');

  const items = query.data?.items ?? [];

  return {
    items,
    total: query.data?.total ?? 0,
    page,
    setPage,
    hasUnread: [...items, ...(recent.data ?? [])].some(item => !item.read),
    targetOf,
    open: (notification: Notification) => {
      if (!notification.read) markRead.mutate(notification.id);
      const target = targetOf(notification);
      if (target) navigate(target);
    },
    markAllRead: () => markAll.mutate(),
    isMarkingAll: markAll.isPending,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: () => void query.refetch(),
  };
}
