import { useMemo, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { ADMIN_PAGE_SIZE, FILTER_ALL } from '@/constants/admin';
import { useAdminTable } from '@/hooks/admin/use-admin-table';
import { useAuth } from '@/hooks/auth/use-auth';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { adminService } from '@/services';
import type { AdminUser } from '@/services/adminService';

export const ROLE_FILTERS = [
  FILTER_ALL,
  'CLIENT',
  'VENDOR',
  'ADMIN',
  'SUPER_ADMIN',
];
export const USER_STATUS_FILTERS = [
  FILTER_ALL,
  'ACTIVE',
  'SUSPENDED',
  'DEACTIVATED',
];

export type UserAction = 'promote' | 'demote' | 'suspend' | 'reactivate';

const RUN: Record<UserAction, (id: string) => Promise<unknown>> = {
  promote: id => adminService.promoteToSuperAdmin(id),
  demote: id => adminService.demoteSuperAdmin(id),
  suspend: id => adminService.setUserStatus(id, 'SUSPENDED'),
  reactivate: id => adminService.setUserStatus(id, 'ACTIVE'),
};

const matches = (user: AdminUser, term: string) =>
  [user.name, user.email, user.phone].some(value =>
    value.toLowerCase().includes(term),
  );

export function useAdminUsers() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { session, refreshSession } = useAuth();
  const [search, setSearch] = useState('');
  const [role, setRole] = useState(FILTER_ALL);
  const [status, setStatus] = useState(FILTER_ALL);
  const term = useDebouncedValue(search).trim().toLowerCase();

  const currentUserId = session?.user.id;
  const isSuperAdmin = session?.user.role === 'super_admin';

  const table = useAdminTable<AdminUser>({
    queryKey: 'admin-users',
    filters: { role, status, term },
    fetchPage: async page => {
      if (!term) return adminService.listUsers(page, { role, status });
      const found = (await adminService.listAllUsers({ role, status })).filter(
        user => matches(user, term),
      );
      const start = (page - 1) * ADMIN_PAGE_SIZE;
      return {
        items: found.slice(start, start + ADMIN_PAGE_SIZE),
        total: found.length,
      };
    },
  });

  const mutation = useMutation({
    mutationFn: ({ user, action }: { user: AdminUser; action: UserAction }) =>
      RUN[action](user.id),
    onSuccess: async (_data, { user, action }) => {
      message.success(
        t(`admin.userActions.${action}.success`, {
          name: user.name || user.email,
        }),
      );
      await queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      if (user.id === currentUserId) await refreshSession();
    },
    onError: (error: Error) => message.error(error.message),
  });

  const actionsFor = useMemo(
    () =>
      (user: AdminUser): UserAction[] => {
        const isSelf = user.id === currentUserId;
        if (user.status !== 'active') return ['reactivate'];
        const actions: UserAction[] = [];
        if (isSuperAdmin) {
          actions.push(user.role === 'super_admin' ? 'demote' : 'promote');
        }
        if (!isSelf && (isSuperAdmin || user.role !== 'super_admin')) {
          actions.push('suspend');
        }
        return actions;
      },
    [currentUserId, isSuperAdmin],
  );

  return {
    table,
    search,
    setSearch,
    role,
    setRole,
    status,
    setStatus,
    currentUserId,
    actionsFor,
    runAction: mutation.mutate,
    isRunning: (user: AdminUser, action: UserAction) =>
      mutation.isPending &&
      mutation.variables.user.id === user.id &&
      mutation.variables.action === action,
  };
}
