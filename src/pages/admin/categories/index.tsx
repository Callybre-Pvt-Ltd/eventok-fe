import { Button, Input, Popconfirm } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { LayoutGrid, Pencil, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { AdminPageHeader } from '@/components/admin/page-header';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
} from '@/components/ui/admin-table';
import { Field, FieldLabel, FormModal } from '@/components/ui/form-modal';
import { ADMIN_PAGE_SIZE } from '@/constants/admin';
import type { Category } from '@/types';
import { useAdminCategories } from './helper';
import { CountText, RowActions, ToolbarSearch } from './styled';

export default function AdminCategoriesPage() {
  const { t } = useTranslation();
  const {
    categories,
    totalCount,
    isFetching,
    error,
    refetch,
    search,
    setSearch,
    isFormOpen,
    isEditing,
    form,
    setName,
    setIcon,
    openCreate,
    openEdit,
    closeForm,
    saveMutation,
    toggleActive,
    togglingId,
  } = useAdminCategories();

  const columns: ColumnsType<Category> = [
    {
      title: t('admin.categoryName'),
      dataIndex: 'name',
      key: 'name',
      render: (name: string) => <CellPrimary>{name}</CellPrimary>,
    },
    {
      title: t('admin.categoryServices'),
      dataIndex: 'serviceCount',
      key: 'serviceCount',
      render: (count?: number) => count ?? 0,
    },
    {
      title: t('admin.status'),
      key: 'status',
      render: (_, category) => {
        const status = category.isActive ? 'active' : 'inactive';
        return (
          <AdminStatusBadge
            status={status}
            label={t(`admin.statuses.${status}`)}
          />
        );
      },
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      render: (_, category) => (
        <RowActions>
          <Button
            size="small"
            icon={<Pencil size={14} />}
            onClick={() => openEdit(category)}
          >
            {t('admin.edit')}
          </Button>
          {category.isActive ? (
            <Popconfirm
              title={t('admin.categoryDeactivateTitle', {
                name: category.name,
              })}
              description={t('admin.categoryDeactivatePrompt', {
                count: category.serviceCount ?? 0,
              })}
              okText={t('admin.categoryDeactivate')}
              cancelText={t('admin.cancel')}
              onConfirm={() => toggleActive(category)}
            >
              <Button size="small" danger loading={togglingId === category.id}>
                {t('admin.categoryDeactivate')}
              </Button>
            </Popconfirm>
          ) : (
            <Button
              size="small"
              loading={togglingId === category.id}
              onClick={() => toggleActive(category)}
            >
              {t('admin.categoryActivate')}
            </Button>
          )}
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navCatalogue')}
        title={t('admin.categories')}
        lead={t('admin.categoriesLead')}
        extra={
          <Button type="primary" icon={<Plus size={16} />} onClick={openCreate}>
            {t('admin.addCategory')}
          </Button>
        }
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <ToolbarSearch>
            <CustomAntdSearchInput
              value={search}
              onChange={setSearch}
              placeholder={t('admin.categorySearchPlaceholder')}
            />
          </ToolbarSearch>
          <CountText>
            {t('admin.categoryCount', {
              shown: categories.length,
              total: totalCount,
            })}
          </CountText>
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        rows={categories}
        columns={columns}
        isFetching={isFetching}
        error={error}
        refetch={refetch}
        emptyText={t('admin.categoryEmpty')}
        pagination={{ pageSize: ADMIN_PAGE_SIZE, showSizeChanger: false }}
      />

      <FormModal
        open={isFormOpen}
        onClose={closeForm}
        icon={LayoutGrid}
        title={isEditing ? t('admin.editCategory') : t('admin.addCategory')}
        width={460}
        primaryLabel={isEditing ? t('admin.save') : t('admin.addCategory')}
        primaryLoading={saveMutation.isPending}
        primaryDisabled={!form.name.trim()}
        onPrimary={() => saveMutation.mutate(form)}
        secondaryLabel={t('admin.cancel')}
      >
        <Field>
          <FieldLabel>{t('admin.categoryName')}</FieldLabel>
          <Input
            value={form.name}
            onChange={event => setName(event.target.value)}
            placeholder={t('admin.categoryNamePlaceholder')}
            maxLength={100}
            autoFocus
          />
        </Field>
        <Field>
          <FieldLabel>{t('admin.categoryIcon')}</FieldLabel>
          <Input
            value={form.icon}
            onChange={event => setIcon(event.target.value)}
            placeholder={t('admin.categoryIconPlaceholder')}
            maxLength={255}
          />
        </Field>
      </FormModal>
    </>
  );
}
