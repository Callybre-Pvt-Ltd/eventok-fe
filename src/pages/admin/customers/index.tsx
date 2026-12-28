import { Button, Popconfirm, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { FilterSelect } from '@/components/global/filter-select';
import { AdminPageHeader } from '@/components/admin/page-header';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
  CellSecondary,
  CellStack,
} from '@/components/ui/admin-table';
import type { AdminUser } from '@/services/adminService';
import { formatDate } from '@/utils/admin/format';
import { ROLE_FILTERS, USER_STATUS_FILTERS, useAdminUsers } from './helper';
import { RowActions, ToolbarSearch } from './styled';

export default function AdminUsersPage() {
  const { t } = useTranslation();
  const {
    table,
    search,
    setSearch,
    role,
    setRole,
    status,
    setStatus,
    currentUserId,
    actionsFor,
    runAction,
    isRunning,
  } = useAdminUsers();

  const columns: ColumnsType<AdminUser> = [
    {
      title: t('admin.user'),
      key: 'user',
      render: (_, user) => (
        <CellStack>
          <CellPrimary>
            {user.name || user.email}{' '}
            {user.id === currentUserId && <Tag>{t('admin.you')}</Tag>}
          </CellPrimary>
          <CellSecondary>{user.email}</CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.mobileNumber'),
      dataIndex: 'phone',
      key: 'phone',
      render: (phone: string, record) => (
        <CellStack>
          <CellPrimary>{phone || '—'}</CellPrimary>
          <div>
            {record.phone && record.phoneVerified ? (
              <Tag color="green">Verified</Tag>
            ) : record.phone ? (
              <Tag color="orange">Pending Verification</Tag>
            ) : (
              <Tag color="red">Missing</Tag>
            )}
          </div>
        </CellStack>
      ),
    },
    {
      title: t('admin.role'),
      dataIndex: 'role',
      key: 'role',
      render: (value: string) => t(`admin.roles.${value}`),
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (value: string) => (
        <AdminStatusBadge status={value} label={t(`admin.statuses.${value}`)} />
      ),
    },
    {
      title: t('admin.joined'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      render: (_, user) => (
        <RowActions>
          {actionsFor(user).map(action => (
            <Popconfirm
              key={action}
              title={t(`admin.userActions.${action}.title`)}
              description={t(
                action === 'promote' && user.role === 'vendor'
                  ? 'admin.userActions.promote.vendorPrompt'
                  : `admin.userActions.${action}.prompt`,
                { name: user.name || user.email },
              )}
              okText={t(`admin.userActions.${action}.label`)}
              cancelText={t('admin.cancel')}
              onConfirm={() => runAction({ user, action })}
            >
              <Button
                size="small"
                danger={action === 'suspend'}
                loading={isRunning(user, action)}
              >
                {t(`admin.userActions.${action}.label`)}
              </Button>
            </Popconfirm>
          ))}
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navPeople')}
        title={t('admin.customers')}
        lead={t('admin.usersLead')}
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <ToolbarSearch>
            <CustomAntdSearchInput
              value={search}
              onChange={setSearch}
              placeholder={t('admin.userSearchPlaceholder')}
            />
          </ToolbarSearch>
          <FilterSelect
            value={role}
            onChange={setRole}
            label={t('admin.role')}
            options={ROLE_FILTERS.map(value => ({
              value,
              label: t(`admin.roleFilters.${value}`),
            }))}
          />
          <FilterSelect
            value={status}
            onChange={setStatus}
            label={t('admin.status')}
            options={USER_STATUS_FILTERS.map(value => ({
              value,
              label: t(`admin.statusFilters.${value}`),
            }))}
          />
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.usersEmpty')}
      />
    </>
  );
}
