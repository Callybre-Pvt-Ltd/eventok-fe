import { apiRequest, apiRequestPaginated } from '@/api/client';
import { ADMIN_PAGE_SIZE, FILTER_ALL } from '@/constants/admin';
import type { UserRole } from '@/types';
import { compressImage } from '@/utils/compress-image';
import { fetchAllPages } from '@/utils/fetch-all-pages';

/** Unlike the older services these calls throw, so a failure reaches the query's `error`. */

export interface AdminPage<T> {
  items: T[];
  total: number;
}

type BackendRole = 'CLIENT' | 'VENDOR' | 'ADMIN' | 'SUPER_ADMIN';
export type AdminUserStatus = 'active' | 'suspended' | 'deactivated';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  phoneVerified: boolean;
  role: UserRole;
  status: AdminUserStatus;
  createdAt: string;
}

export interface AdminStats {
  totalVendors: number;
  totalCustomers: number;
  totalBookings: number;
  bookingsThisMonth: number;
  pendingVendors: number;
  pendingPayouts: number;
  pendingReviews: number;
}

export interface AdminPayment {
  id: string;
  booking_id: string;
  razorpay_payment_id: string | null;
  amount: string | number;
  status: string;
  created_at: string;
}

export interface AdminRefund {
  id: string;
  payment_id: string;
  booking_id: string | null;
  vendor_id: string | null;
  amount: string | number;
  reason: string | null;
  status: string;
  created_at: string;
}

export interface PaymentsSummary {
  gross_revenue: string | number;
  total_commissions: string | number;
  total_refunded: string | number;
  net_revenue: string | number;
}

export type PayoutStatus = 'PENDING' | 'APPROVED' | 'PROCESSING' | 'PAID';

export interface AdminPayout {
  id: string;
  booking_id: string;
  vendor_id: string;
  amount: string | number;
  platform_commission: string | number;
  vendor_amount: string | number;
  status: PayoutStatus;
  released_at: string | null;
  created_at: string;
}

export interface PayoutsSummary {
  total_paid: string | number;
  total_pending: string | number;
}

export interface AdminReview {
  id: string;
  booking_id: string;
  vendor_id: string;
  rating: number;
  comment: string | null;
  status: 'PENDING' | 'PUBLISHED' | 'REJECTED';
  created_at: string;
}

export interface AdminHeroSlide {
  id: string;
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  title_trail: string;
  subtitle: string;
  cta_href: string;
  object_position: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface HeroSlideFormInput {
  eyebrow: string;
  title_lead: string;
  title_accent: string;
  title_trail: string;
  subtitle: string;
  cta_href: string;
  object_position: string;
  display_order: number;
  is_active: boolean;
}

interface ApiAdminUser {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  phone_verified?: boolean;
  role: BackendRole;
  status: string;
  created_at: string;
}

interface ApiDashboard {
  total_users: Record<string, number>;
  total_vendors: Record<string, number>;
  total_bookings: Record<string, number>;
  bookings_this_month: number;
  pending_vendor_verifications: number;
  pending_payouts: number;
  pending_reviews: number;
}

const FRONTEND_ROLES: Record<BackendRole, UserRole> = {
  CLIENT: 'customer',
  VENDOR: 'vendor',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
};

const mapUser = (user: ApiAdminUser): AdminUser => ({
  id: user.id,
  name: user.full_name,
  email: user.email,
  phone: user.phone ?? '',
  phoneVerified: Boolean(user.phone_verified),
  role: FRONTEND_ROLES[user.role],
  status: user.status.toLowerCase() as AdminUserStatus,
  createdAt: user.created_at,
});

const sum = (counts: Record<string, number>) =>
  Object.values(counts).reduce((total, count) => total + count, 0);

const optional = (value: string) => (value === FILTER_ALL ? undefined : value);

const listPage = async <T>(
  path: string,
  page: number,
  filters: Record<string, string | undefined>,
): Promise<AdminPage<T>> => {
  const { items, total } = await apiRequestPaginated<T>(path, {
    query: { ...filters, page, page_size: ADMIN_PAGE_SIZE },
  });
  return { items, total };
};

export const adminService = {
  async getStats(): Promise<AdminStats> {
    const raw = await apiRequest<ApiDashboard>('/admin/dashboard');
    return {
      totalVendors: sum(raw.total_vendors),
      totalCustomers: raw.total_users.CLIENT ?? 0,
      totalBookings: sum(raw.total_bookings),
      bookingsThisMonth: raw.bookings_this_month,
      pendingVendors: raw.pending_vendor_verifications,
      pendingPayouts: raw.pending_payouts,
      pendingReviews: raw.pending_reviews,
    };
  },

  async listUsers(
    page: number,
    filters: { role: string; status: string },
  ): Promise<AdminPage<AdminUser>> {
    const { items, total } = await listPage<ApiAdminUser>(
      '/admin/users',
      page,
      { role: optional(filters.role), status: optional(filters.status) },
    );
    return { items: items.map(mapUser), total };
  },

  /** `/admin/users` has no search parameter, so a search has to read the whole list. */
  async listAllUsers(filters: {
    role: string;
    status: string;
  }): Promise<AdminUser[]> {
    const users = await fetchAllPages(query =>
      apiRequestPaginated<ApiAdminUser>('/admin/users', {
        query: {
          ...query,
          role: optional(filters.role),
          status: optional(filters.status),
        },
      }),
    );
    return users.map(mapUser);
  },

  setUserStatus(id: string, status: 'ACTIVE' | 'SUSPENDED') {
    return apiRequest(`/admin/users/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  },

  promoteToSuperAdmin(id: string) {
    return apiRequest(`/admin/super-admins/${id}/promote`, { method: 'POST' });
  },

  demoteSuperAdmin(id: string) {
    return apiRequest(`/admin/super-admins/${id}/demote`, { method: 'POST' });
  },

  setBookingStatus(id: string, status: string) {
    return apiRequest(`/admin/bookings/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  },

  listPayments(page: number, filters: { status: string; bookingId?: string }) {
    return listPage<AdminPayment>('/admin/payments', page, {
      status: optional(filters.status),
      booking_id: filters.bookingId,
    });
  },

  /** Money collected and refunded over the last 30 days (the API's default range). */
  getPaymentsSummary() {
    return apiRequest<PaymentsSummary>('/admin/payments/summary');
  },

  listRefunds(page: number, filters: { status: string }) {
    return listPage<AdminRefund>('/admin/refunds', page, {
      status: optional(filters.status),
    });
  },

  listAllRefunds() {
    return fetchAllPages(query =>
      apiRequestPaginated<AdminRefund>('/admin/refunds', { query }),
    );
  },

  refundPayment(paymentId: string, body: { amount: number; reason: string }) {
    return apiRequest(`/payments/${paymentId}/refunds`, {
      method: 'POST',
      body,
    });
  },

  listPayouts(page: number, filters: { status: string }) {
    return listPage<AdminPayout>('/admin/payouts', page, {
      status: optional(filters.status),
    });
  },

  /** Payouts created over the last 30 days (the API's default range). */
  getPayoutsSummary() {
    return apiRequest<PayoutsSummary>('/admin/payouts/summary');
  },

  setPayoutStatus(id: string, status: PayoutStatus) {
    return apiRequest(`/admin/payouts/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  },

  listReviews(page: number, filters: { status: string }) {
    return listPage<AdminReview>('/admin/reviews', page, {
      status: optional(filters.status),
    });
  },

  moderateReview(id: string, status: 'PUBLISHED' | 'REJECTED') {
    return apiRequest(`/admin/reviews/${id}`, {
      method: 'PATCH',
      body: { status },
    });
  },

  listHeroSlides() {
    return apiRequest<AdminHeroSlide[]>('/admin/hero-slides');
  },

  async createHeroSlide(payload: HeroSlideFormInput, file: File) {
    const formData = new FormData();
    formData.append('file', await compressImage(file));
    formData.append('eyebrow', payload.eyebrow);
    formData.append('title_lead', payload.title_lead);
    formData.append('title_accent', payload.title_accent);
    formData.append('title_trail', payload.title_trail);
    formData.append('subtitle', payload.subtitle);
    formData.append('cta_href', payload.cta_href);
    formData.append('object_position', payload.object_position);
    formData.append('display_order', String(payload.display_order));
    formData.append('is_active', String(payload.is_active));
    return apiRequest<AdminHeroSlide>('/admin/hero-slides', {
      method: 'POST',
      formData,
    });
  },

  updateHeroSlide(id: string, payload: Partial<HeroSlideFormInput>) {
    return apiRequest<AdminHeroSlide>(`/admin/hero-slides/${id}`, {
      method: 'PATCH',
      body: payload,
    });
  },

  async replaceHeroSlideImage(id: string, file: File) {
    const formData = new FormData();
    formData.append('file', await compressImage(file));
    return apiRequest<AdminHeroSlide>(`/admin/hero-slides/${id}/image`, {
      method: 'PUT',
      formData,
    });
  },

  deleteHeroSlide(id: string) {
    return apiRequest<null>(`/admin/hero-slides/${id}`, {
      method: 'DELETE',
    });
  },
};
