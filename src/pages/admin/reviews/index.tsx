import { Button, Popconfirm, Rate } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { AdminPageHeader } from '@/components/admin/page-header';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
  CellSecondary,
  CellStack,
  FilterButton,
  FilterGroup,
} from '@/components/ui/admin-table';
import type { AdminReview } from '@/services/adminService';
import { formatDate, shortId } from '@/utils/admin/format';
import { REVIEW_DECISIONS, REVIEW_FILTERS, useAdminReviews } from './helper';
import { CommentText, RowActions } from './styled';

export default function AdminReviewsPage() {
  const { t } = useTranslation();
  const { table, vendorNames, status, setStatus, moderate, isModerating } =
    useAdminReviews();

  const columns: ColumnsType<AdminReview> = [
    {
      title: t('admin.bookingVendor'),
      key: 'vendor',
      render: (_, review) => (
        <CellStack>
          <CellPrimary>
            {vendorNames.get(review.vendor_id) ?? shortId(review.vendor_id)}
          </CellPrimary>
          <CellSecondary>
            {t('admin.bookingTitle', { id: shortId(review.booking_id) })}
          </CellSecondary>
        </CellStack>
      ),
    },
    {
      title: t('admin.reviewRating'),
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => <Rate disabled value={rating} />,
    },
    {
      title: t('admin.reviewComment'),
      dataIndex: 'comment',
      key: 'comment',
      render: (comment: string | null) => (
        <CommentText>{comment || t('admin.reviewNoComment')}</CommentText>
      ),
    },
    {
      title: t('admin.createdAt'),
      dataIndex: 'created_at',
      key: 'created_at',
      render: (value: string) => formatDate(value),
    },
    {
      title: t('admin.status'),
      dataIndex: 'status',
      key: 'status',
      render: (value: string) => (
        <AdminStatusBadge
          status={value}
          label={t(`admin.statuses.${value.toLowerCase()}`)}
        />
      ),
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      render: (_, review) =>
        review.status === 'PENDING' ? (
          <RowActions>
            {REVIEW_DECISIONS.map(decision => (
              <Popconfirm
                key={decision}
                title={t(`admin.reviewDecisions.${decision}.title`)}
                description={t(`admin.reviewDecisions.${decision}.prompt`)}
                okText={t(`admin.reviewDecisions.${decision}.label`)}
                cancelText={t('admin.cancel')}
                onConfirm={() => moderate({ id: review.id, decision })}
              >
                <Button
                  size="small"
                  type={decision === 'PUBLISHED' ? 'primary' : 'default'}
                  danger={decision === 'REJECTED'}
                  loading={isModerating(review.id, decision)}
                >
                  {t(`admin.reviewDecisions.${decision}.label`)}
                </Button>
              </Popconfirm>
            ))}
          </RowActions>
        ) : (
          '—'
        ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navBookings')}
        title={t('admin.reviews')}
        lead={t('admin.reviewsLead')}
      />
      <AdminToolbar>
        <AdminToolbarLeft>
          <FilterGroup>
            {REVIEW_FILTERS.map(filter => (
              <FilterButton
                key={filter}
                type="button"
                $active={status === filter}
                aria-pressed={status === filter}
                onClick={() => setStatus(filter)}
              >
                {t(`admin.statusFilters.${filter}`)}
              </FilterButton>
            ))}
          </FilterGroup>
        </AdminToolbarLeft>
      </AdminToolbar>
      <AdminDataTable
        {...table}
        columns={columns}
        emptyText={t('admin.reviewsEmpty')}
      />
    </>
  );
}
