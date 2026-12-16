import { apiRequest, apiRequestPaginated, ApiError } from '@/api/client';
import type { Category, Review, ServiceResponse } from '@/types';

interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  is_active: boolean;
  created_at: string;
  service_count?: number;
}

interface DashboardStats {
  total_users: Record<string, number>;
  total_vendors: Record<string, number>;
  pending_vendor_verifications: number;
  total_bookings: Record<string, number>;
  bookings_this_month: number;
  pending_payouts: number;
  open_enquiries: number;
  pending_reviews: number;
}

type VendorStatusCounts = Record<
  'APPROVED' | 'PENDING' | 'UNDER_REVIEW' | 'REJECTED',
  number
>;

export interface VendorAnalytics {
  from: string;
  to: string;
  total: number;
  active: number;
  inactive: number;
  byStatus: VendorStatusCounts;
  registrations: { date: string; count: number }[];
  registrationsInRange: number;
}

interface ApiVendorAnalytics {
  from_date: string;
  to_date: string;
  total: number;
  active: number;
  inactive: number;
  by_status: VendorStatusCounts;
  registrations: { date: string; count: number }[];
  registrations_in_range: number;
}

const wrap = async <T>(fn: () => Promise<T>): Promise<ServiceResponse<T>> => {
  try {
    return { data: await fn(), error: null };
  } catch (error) {
    const message =
      error instanceof ApiError ? error.message : 'Request failed';
    return { data: null, error: message };
  }
};

const mapCategory = (c: ApiCategory): Category => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  icon: c.icon ?? 'sparkles',
  description: '',
  isActive: c.is_active !== false,
  serviceCount: c.service_count ?? 0,
});

/** The catalogue is small but can exceed the API's default page; ask for the whole thing. */
const CATEGORY_PAGE_SIZE = 100;

export const categoryService = {
  async getAll(): Promise<ServiceResponse<Category[]>> {
    return wrap(async () => {
      const page = await apiRequestPaginated<ApiCategory>('/categories', {
        auth: false,
        query: { page: 1, page_size: CATEGORY_PAGE_SIZE },
      });
      return (page.items ?? [])
        .filter(c => c.is_active !== false)
        .map(mapCategory);
    });
  },

  /** Admin view: every category, deactivated ones included. */
  async listForAdmin(): Promise<ServiceResponse<Category[]>> {
    return wrap(async () => {
      const page = await apiRequestPaginated<ApiCategory>('/categories', {
        query: {
          page: 1,
          page_size: CATEGORY_PAGE_SIZE,
          include_inactive: true,
        },
      });
      return (page.items ?? []).map(mapCategory);
    });
  },

  /** Slug is derived server-side from the name, so it is never sent. */
  async create(payload: {
    name: string;
    icon?: string | null;
  }): Promise<ServiceResponse<Category>> {
    return wrap(async () => {
      const created = await apiRequest<ApiCategory>('/admin/categories', {
        method: 'POST',
        body: { name: payload.name, icon: payload.icon || null },
      });
      return mapCategory(created);
    });
  },

  async update(
    id: string,
    payload: { name?: string; icon?: string | null; isActive?: boolean },
  ): Promise<ServiceResponse<Category>> {
    return wrap(async () => {
      const updated = await apiRequest<ApiCategory>(`/admin/categories/${id}`, {
        method: 'PATCH',
        body: {
          ...(payload.name !== undefined ? { name: payload.name } : null),
          ...(payload.icon !== undefined
            ? { icon: payload.icon || null }
            : null),
          ...(payload.isActive !== undefined
            ? { is_active: payload.isActive }
            : null),
        },
      });
      return mapCategory(updated);
    });
  },

  async remove(id: string): Promise<ServiceResponse<null>> {
    return wrap(async () => {
      await apiRequest(`/admin/categories/${id}`, { method: 'DELETE' });
      return null;
    });
  },
};

export const reviewService = {
  async getByVendor(vendorId: string): Promise<ServiceResponse<Review[]>> {
    return wrap(async () => {
      const res = await apiRequest<{
        items?: {
          id: string;
          rating: number;
          comment: string | null;
          reviewer_name: string;
          created_at: string;
        }[];
      }>(`/vendors/${vendorId}/reviews`, {
        query: { page: 1, page_size: 50 },
      });
      return (res.items ?? []).map(r => ({
        id: r.id,
        vendorId,
        customerName: r.reviewer_name || 'Customer',
        rating: r.rating,
        comment: r.comment ?? '',
        createdAt: r.created_at,
      }));
    });
  },

  async getFeatured(): Promise<ServiceResponse<Review[]>> {
    return { data: [], error: null };
  },
};

export const analyticsService = {
  async getDashboardStats(): Promise<
    ServiceResponse<{
      totalVendors: number;
      pendingApprovals: number;
      totalBookings: number;
      totalRevenue: number;
      totalCustomers: number;
      openEnquiries: number;
      bookingsThisMonth: number;
      raw: DashboardStats;
    }>
  > {
    return wrap(async () => {
      const [raw, summary] = await Promise.all([
        apiRequest<DashboardStats>('/admin/dashboard'),
        apiRequest<{ gross_revenue?: number }>('/admin/payments/summary').catch(
          () => null,
        ),
      ]);
      const vendors = raw.total_vendors ?? {};
      const users = raw.total_users ?? {};
      const bookings = raw.total_bookings ?? {};
      return {
        totalVendors: Object.values(vendors).reduce((a, b) => a + b, 0),
        pendingApprovals: raw.pending_vendor_verifications,
        totalBookings: Object.values(bookings).reduce((a, b) => a + b, 0),
        totalRevenue: Number(summary?.gross_revenue ?? 0),
        totalCustomers: users.CLIENT ?? users.client ?? 0,
        openEnquiries: raw.open_enquiries,
        bookingsThisMonth: raw.bookings_this_month,
        raw,
      };
    });
  },

  /** Vendor overview: totals, active/inactive split and registration trend. */
  async getVendorAnalytics(
    fromDate: string,
    toDate: string,
  ): Promise<ServiceResponse<VendorAnalytics>> {
    return wrap(async () => {
      const raw = await apiRequest<ApiVendorAnalytics>(
        '/admin/analytics/vendors',
        { query: { from_date: fromDate, to_date: toDate } },
      );
      return {
        from: raw.from_date,
        to: raw.to_date,
        total: raw.total,
        active: raw.active,
        inactive: raw.inactive,
        byStatus: raw.by_status,
        registrations: raw.registrations.map(p => ({
          date: p.date,
          count: p.count,
        })),
        registrationsInRange: raw.registrations_in_range,
      };
    });
  },

  async getAnalytics(fromDate: string, toDate: string) {
    return wrap(() =>
      apiRequest('/admin/analytics', {
        query: { from_date: fromDate, to_date: toDate },
      }),
    );
  },
};
