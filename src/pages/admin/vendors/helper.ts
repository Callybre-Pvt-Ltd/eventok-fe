import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ADMIN_PAGE_SIZE } from '@/constants/admin';
import { useAdminVendorList } from '@/hooks/admin/use-admin-vendors';
import type { VendorPrivate } from '@/types';

export const VENDOR_FILTERS = [
  'all',
  'pending',
  'approved',
  'rejected',
] as const;
export type VendorStatusFilter = (typeof VENDOR_FILTERS)[number];

export const VENDOR_SORTS = [
  'newest',
  'name_asc',
  'name_desc',
  'experience_desc',
] as const;
export type VendorSortOption = (typeof VENDOR_SORTS)[number];

/** The queue filter covers both waiting states; the API moves between them by itself. */
export const isWaiting = (vendor: VendorPrivate) =>
  vendor.status === 'pending' || vendor.status === 'under_review';

const matchesFilter = (vendor: VendorPrivate, filter: VendorStatusFilter) => {
  if (filter === 'all') return true;
  return filter === 'pending' ? isWaiting(vendor) : vendor.status === filter;
};

const createdTime = (vendor: VendorPrivate) =>
  new Date(vendor.createdAt ?? 0).getTime();

const COMPARE: Record<
  VendorSortOption,
  (a: VendorPrivate, b: VendorPrivate) => number
> = {
  newest: (a, b) => createdTime(b) - createdTime(a),
  name_asc: (a, b) => a.businessName.localeCompare(b.businessName),
  name_desc: (a, b) => b.businessName.localeCompare(a.businessName),
  experience_desc: (a, b) => b.experience - a.experience,
};

export function useAdminVendors() {
  const { query } = useAdminVendorList();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<VendorSortOption>('newest');

  const statusFilter =
    VENDOR_FILTERS.find(filter => filter === searchParams.get('status')) ??
    'all';
  const reviewId = searchParams.get('review');

  const setParam = (name: string, value: string | null) =>
    setSearchParams(
      previous => {
        const next = new URLSearchParams(previous);
        if (value) next.set(name, value);
        else next.delete(name);
        return next;
      },
      { replace: true },
    );

  const allVendors = useMemo(() => query.data ?? [], [query.data]);

  const vendors = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allVendors
      .filter(
        vendor =>
          matchesFilter(vendor, statusFilter) &&
          [
            vendor.businessName,
            vendor.ownerName,
            vendor.city,
            vendor.mobileNumber,
          ].some(value => value?.toLowerCase().includes(term)),
      )
      .sort(COMPARE[sortBy]);
  }, [allVendors, statusFilter, searchTerm, sortBy]);

  return {
    vendors,
    counts: Object.fromEntries(
      VENDOR_FILTERS.map(filter => [
        filter,
        allVendors.filter(vendor => matchesFilter(vendor, filter)).length,
      ]),
    ),
    isFetching: query.isFetching,
    error: query.data ? null : query.error,
    refetch: () => void query.refetch(),
    pagination: { pageSize: ADMIN_PAGE_SIZE, showSizeChanger: false },
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter: (filter: VendorStatusFilter) =>
      setParam('status', filter === 'all' ? null : filter),
    sortBy,
    setSortBy,
    reviewTarget: allVendors.find(vendor => vendor.id === reviewId) ?? null,
    openReview: (vendor: VendorPrivate) => setParam('review', vendor.id),
    closeReview: () => setParam('review', null),
  };
}
