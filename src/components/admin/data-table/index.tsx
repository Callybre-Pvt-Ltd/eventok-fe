import { Table } from 'antd';
import { ErrorState } from '@/components/global/error-state';
import type { AdminDataTableProps } from './helper';
import { AdminTableCard } from './styled';

/** Admin list with its loading, failed and empty states in one place. */
export function AdminDataTable<T extends { id: string }>({
  rows,
  columns,
  isFetching,
  error,
  refetch,
  emptyText,
  pagination,
}: AdminDataTableProps<T>) {
  if (error) return <ErrorState message={error.message} onRetry={refetch} />;

  return (
    <AdminTableCard>
      <Table<T>
        dataSource={rows}
        columns={columns}
        rowKey="id"
        loading={isFetching}
        scroll={{ x: 'max-content' }}
        pagination={pagination}
        locale={{ emptyText }}
      />
    </AdminTableCard>
  );
}
