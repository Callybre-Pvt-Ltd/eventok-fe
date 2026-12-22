import { apiRequest, apiRequestPaginated, ApiError } from '@/api/client';
import type { ServiceResponse } from '@/types';
import type { DiscoveryVendor } from '@/pages/services/filters';

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
  is_active: boolean;
  created_at: string;
  service_count: number;
}

export interface ApiIncludedItem {
  name: string;
  quantity?: string | null;
  category?: string | null;
}

export interface ApiService {
  id: string;
  category_id: string;
  title: string;
  description: string | null;
  starting_price: string | number;
  commission_amount?: string | number;
  customer_price?: string | number;
  status: string;
  created_at: string;
  vendor_id?: string;
  whats_included?: string[];
  included_items?: ApiIncludedItem[];
  good_to_know?: string[];
  cancellation_policy?: string[];
  /** Sent by the catalogue listing; absent elsewhere. */
  image_urls?: string[] | null;
}

export interface ApiServiceImage {
  id: string;
  service_id: string;
  display_order: number;
  image_url: string;
  is_color_customizable?: boolean;
  customizable_elements?: string[];
  created_at: string;
}

export interface ApiColorSelection {
  object_name: string;
  colors: string[];
  color_names: string[];
}

export interface ApiImageRecolorResponse {
  preview_url: string | null;
  image_base64: string | null;
  ai_powered: boolean;
  provider: string;
  cached: boolean;
  disclaimer: string;
  selections: ApiColorSelection[];
}

export interface ApiRecommendationItem {
  service: ApiService;
  category_name: string | null;
  category_slug: string | null;
  image_url: string | null;
  reason: string;
  match_type: string;
  compatible_with_selection: boolean;
}

export interface ApiServiceAddon {
  id: string;
  service_id: string;
  name: string;
  description: string | null;
  price: string | number;
  is_active: boolean;
  created_at: string;
}

export interface ApiPublicPackage {
  id: string;
  vendor_id: string;
  name: string;
  description: string | null;
  price: string | number;
  is_active: boolean;
  service_ids: string[];
  individual_total: string | number;
  savings: string | number;
  commission_amount: string | number;
  customer_price: string | number;
  vendor_name: string | null;
  service_titles?: string[];
  image_url?: string | null;
  created_at: string;
}

export interface PackageListFilters {
  q?: string;
  vendor_id?: string;
  page?: number;
  page_size?: number;
}

export interface ServiceListFilters {
  q?: string;
  category_id?: string;
  vendor_id?: string;
  min_price?: number;
  max_price?: number;
  city?: string;
  sort?: string;
  page?: number;
  page_size?: number;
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

/** Default list page size — keep payloads small for storefront. */
export const DEFAULT_PAGE_SIZE = 20;

const CATEGORIES_TTL_MS = 60_000;
let categoriesCache: { at: number; items: ApiCategory[] } | null = null;
let categoriesInflight: Promise<ApiCategory[]> | null = null;

const initialsOf = (title: string) =>
  title
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || 'EO';

export const toDiscoveryCard = (
  service: ApiService,
  category?: Pick<ApiCategory, 'id' | 'name' | 'slug'> | null,
  images: string[] = [],
): DiscoveryVendor => {
  const price =
    Number(service.customer_price) || Number(service.starting_price) || 0;
  const categoryName = category?.name;
  return {
    id: service.id,
    displayName: service.title,
    description: service.description ?? '',
    initials: initialsOf(service.title),
    category: categoryName ?? 'Service',
    categorySlug: category?.slug ?? service.category_id,
    city: '',
    state: '',
    country: 'India',
    locationLabel: 'India',
    rating: 0,
    projects: 0,
    bookings: 0,
    views: 0,
    budgetFrom: price,
    years: 0,
    portfolioCount: images.length,
    image: images[0] ?? '',
    images,
    tags: categoryName ? [categoryName] : [],
    eventTypes: [],
    whatsIncluded: service.whats_included ?? [],
    includedItems: service.included_items ?? [],
    goodToKnow: service.good_to_know ?? [],
    cancellationPolicy: service.cancellation_policy ?? [],
    verified: true,
    featured: false,
    trending: false,
    weekendReady: true,
    availableThisMonth: true,
    createdAt: service.created_at,
    keywords: [service.title, service.description ?? '', categoryName ?? '']
      .join(' ')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean),
  };
};

/** Categories are a short list but can exceed the storefront page size; fetch them all. */
const CATEGORY_PAGE_SIZE = 100;

async function fetchCategories(): Promise<ApiCategory[]> {
  if (categoriesCache && Date.now() - categoriesCache.at < CATEGORIES_TTL_MS) {
    return categoriesCache.items;
  }
  if (categoriesInflight) return categoriesInflight;

  categoriesInflight = (async () => {
    const page = await apiRequestPaginated<ApiCategory>('/categories', {
      auth: false,
      query: { page: 1, page_size: CATEGORY_PAGE_SIZE },
    });
    const items = page.items.filter(c => c.is_active !== false);
    categoriesCache = { at: Date.now(), items };
    return items;
  })().finally(() => {
    categoriesInflight = null;
  });

  return categoriesInflight;
}

/** Full image metadata records (including colour customization flags); returns [] on failure. */
const fetchServiceImageMedia = (id: string): Promise<ApiServiceImage[]> =>
  apiRequest<ApiServiceImage[]>(`/services/${id}/images`, {
    auth: false,
  }).catch(() => []);

/** Image URLs of one service; a failed lookup just means no photos. */
const fetchServiceImages = (id: string): Promise<string[]> =>
  fetchServiceImageMedia(id).then(imgs => imgs.map(i => i.image_url));

export const marketplaceService = {
  listServiceImages: fetchServiceImages,
  listServiceImageMedia: fetchServiceImageMedia,

  async recolorServiceImage(
    serviceId: string,
    imageId: string,
    payload: {
      selections: ApiColorSelection[];
      combination_name?: string;
    },
  ): Promise<ServiceResponse<ApiImageRecolorResponse>> {
    return wrap(() =>
      apiRequest<ApiImageRecolorResponse>(
        `/services/${serviceId}/images/${imageId}/recolor`,
        {
          method: 'POST',
          auth: false,
          body: payload,
        },
      ),
    );
  },

  async getServiceRecommendations(
    serviceId: string,
    limit = 8,
  ): Promise<ServiceResponse<ApiRecommendationItem[]>> {
    return wrap(() =>
      apiRequest<ApiRecommendationItem[]>(
        `/services/${serviceId}/recommendations`,
        {
          auth: false,
          query: { limit },
        },
      ),
    );
  },

  async getBatchRecommendations(
    serviceIds: string[],
    limit = 8,
  ): Promise<ServiceResponse<ApiRecommendationItem[]>> {
    return wrap(() =>
      apiRequest<ApiRecommendationItem[]>('/services/recommendations', {
        method: 'POST',
        auth: false,
        body: { service_ids: serviceIds, limit },
      }),
    );
  },

  async listCategories(): Promise<ServiceResponse<ApiCategory[]>> {
    return wrap(async () => fetchCategories());
  },

  async listServices(
    filters: ServiceListFilters = {},
  ): Promise<
    ServiceResponse<{ items: DiscoveryVendor[]; total: number; pages: number }>
  > {
    return wrap(async () => {
      const [categories, page] = await Promise.all([
        fetchCategories(),
        apiRequestPaginated<ApiService>('/services', {
          auth: false,
          query: {
            q: filters.q,
            category_id: filters.category_id,
            vendor_id: filters.vendor_id,
            min_price: filters.min_price,
            max_price: filters.max_price,
            city: filters.city,
            sort: filters.sort,
            page: filters.page ?? 1,
            page_size: filters.page_size ?? DEFAULT_PAGE_SIZE,
          },
        }),
      ]);
      const byId = new Map(categories.map(c => [c.id, c]));

      const items = await Promise.all(
        page.items.map(async service => {
          const cat = byId.get(service.category_id);
          const images =
            service.image_urls ?? (await fetchServiceImages(service.id));
          return toDiscoveryCard(service, cat ?? null, images);
        }),
      );

      return { items, total: page.total, pages: page.pages };
    });
  },

  /** Active packages of approved vendors — what the public storefront shows. */
  async listPackages(
    filters: PackageListFilters = {},
  ): Promise<
    ServiceResponse<{ items: ApiPublicPackage[]; total: number; pages: number }>
  > {
    return wrap(async () => {
      const page = await apiRequestPaginated<ApiPublicPackage>('/packages', {
        auth: false,
        query: {
          q: filters.q,
          vendor_id: filters.vendor_id,
          page: filters.page ?? 1,
          page_size: filters.page_size ?? DEFAULT_PAGE_SIZE,
        },
      });
      return { items: page.items, total: page.total, pages: page.pages };
    });
  },

  /** Add-ons a shopper can request on a service. Unauthenticated and active-only — the
   *  vendor-portal variant in `vendorService` also returns deactivated rows. */
  async listServiceAddons(
    serviceId: string,
  ): Promise<ServiceResponse<ApiServiceAddon[]>> {
    return wrap(() =>
      apiRequest<ApiServiceAddon[]>(`/services/${serviceId}/addons`, {
        auth: false,
        query: { active_only: true },
      }),
    );
  },

  async getPackage(id: string): Promise<ServiceResponse<ApiPublicPackage>> {
    return wrap(() =>
      apiRequest<ApiPublicPackage>(`/packages/${id}`, { auth: false }),
    );
  },

  async getService(
    id: string,
  ): Promise<
    ServiceResponse<
      DiscoveryVendor & { raw: ApiService; imageMedia: ApiServiceImage[] }
    >
  > {
    return wrap(async () => {
      // Independent requests: fetch them together instead of one after another.
      const [service, categories, imageMedia] = await Promise.all([
        apiRequest<ApiService>(`/services/${id}`, { auth: false }),
        fetchCategories(),
        fetchServiceImageMedia(id),
      ]);
      const images = imageMedia.map(img => img.image_url);
      const cat = categories.find(c => c.id === service.category_id);
      return {
        ...toDiscoveryCard(service, cat ?? null, images),
        raw: service,
        imageMedia,
      };
    });
  },
};
