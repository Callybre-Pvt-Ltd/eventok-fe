import type { TablePaginationConfig, TableProps } from 'antd';

export interface AdminDataTableProps<T> {
  rows: T[];
  columns: TableProps<T>['columns'];
  isFetching: boolean;
  error?: Error | null;
  refetch: () => void;
  emptyText: string;
  pagination: TablePaginationConfig;
}
