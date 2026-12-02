import { CATALOG_MAX_PRICE, DEFAULT_CATEGORY_TILES } from '@/constants/catalog';
import { photography } from '@/design-system/tokens/photography';
import {
  DEFAULT_PAGE_SIZE,
  marketplaceService,
  type ApiCategory,
  type ApiIncludedItem,
  type ApiRecommendationItem,
  type ApiService,
  type ApiServiceImage,
} from '@/services/marketplaceService';
import type {
  CatalogCategory,
  CatalogEventType,
  CatalogFilters,
  CatalogIncludedItem,
  CatalogPackage,
  CatalogService,
  HeroSlide,
  PreviousWorkItem,
  RecommendationItem,
  ServiceImageMedia,
  VenueListing,
} from '@/types/catalog';
import type { ServiceResponse } from '@/types';

const EVENT_FROM_SLUG: Record<string, CatalogEventType> = {
  'wedding-decorations': 'wedding',
  'birthday-decorations': 'birthday',
  'balloon-decor': 'birthday',
  'photo-booth-props': 'birthday',
  'theme-parties': 'birthday',
  'engagement-decor': 'wedding',
  'engagement-ring-ceremony': 'wedding',
  'entrance-welcome-gate': 'wedding',
  'floral-decor': 'wedding',
  'haldi-mehendi': 'wedding',
  'lighting-ambiance': 'wedding',
  'stage-backdrop': 'wedding',
  'tent-outdoor-setup': 'wedding',
  'baby-shower': 'baby-shower',
  'baby-shower-naming': 'baby-shower',
  'anniversary-decor': 'anniversary',
  'corporate-events': 'corporate',
  'corporate-office-events': 'corporate',
  'home-decoration': 'home-decoration',
  'roka-ceremony': 'wedding',
  'cakes-desserts': 'birthday',
  'led-neon-decor': 'birthday',
  'photography-videography': 'wedding',
  'return-gifts-favors': 'birthday',
  'catering-food-counters': 'wedding',
};

const resolveEventType = (slug: string): CatalogEventType => {
  if (EVENT_FROM_SLUG[slug]) return EVENT_FROM_SLUG[slug];
  const s = slug.toLowerCase();
  if (
    s.includes('birthday') ||
    s.includes('balloon') ||
    s.includes('theme') ||
    s.includes('cake') ||
    s.includes('dessert') ||
    s.includes('led') ||
    s.includes('neon') ||
    s.includes('gift') ||
    s.includes('favor')
  ) {
    return 'birthday';
  }
  if (s.includes('anniversary')) return 'anniversary';
  if (s.includes('baby') || s.includes('naming')) return 'baby-shower';
  if (s.includes('corporate') || s.includes('office')) return 'corporate';
  if (s.includes('home')) return 'home-decoration';
  return 'wedding';
};

const wrap = async <T>(fn: () => Promise<T>): Promise<ServiceResponse<T>> => {
  try {
    return { data: await fn(), error: null };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Request failed';
    return { data: null, error: message };
  }
};

const mapIncludedItems = (
  rawItems?: ApiIncludedItem[],
  legacyStrings?: string[],
): CatalogIncludedItem[] => {
  if (rawItems?.length) {
    return rawItems.map(item => ({
      label: item.name,
      included: true,
      quantity: item.quantity ?? null,
      category: item.category ?? null,
    }));
  }
  return (legacyStrings ?? []).map(label => ({ label, included: true }));
};

const mapImageMedia = (
  media?: ApiServiceImage[],
  fallbackUrls: string[] = [],
): ServiceImageMedia[] => {
  if (media?.length) {
    return media.map(img => ({
      id: img.id,
      imageUrl: img.image_url,
      displayOrder: img.display_order,
      isColorCustomizable: img.is_color_customizable ?? true,
      customizableElements: img.customizable_elements ?? [],
    }));
  }
  return fallbackUrls.map((url, idx) => ({
    id: `local-${idx}`,
    imageUrl: url,
    displayOrder: idx,
    isColorCustomizable: true,
    customizableElements: [],
  }));
};

const toCatalog = (
  service: ApiService,
  category?: Pick<ApiCategory, 'id' | 'name' | 'slug'> | null,
  images: string[] = [],
  imageMedia?: ApiServiceImage[],
): CatalogService => {
  const price =
    Number(service.customer_price) || Number(service.starting_price) || 0;
  const slug = category?.slug ?? '';
  const eventType = resolveEventType(slug);
  const goodToKnow = service.good_to_know ?? [];
  const cancellation = service.cancellation_policy ?? [];
  return {
    id: service.id,
    slug: service.id,
    title: service.title,
    categorySlug: slug || service.category_id,
    eventType,
    description: service.description ?? '',
    price,
    originalPrice: price,
    bookingAmount: Math.max(19, Math.round(price * 0.2)),
    rating: 0,
    reviewCount: 0,
    images,
    imageMedia: mapImageMedia(imageMedia, images),
    tags: category ? [category.name] : [],
    attributes: category ? [category.name] : [],
    whatsIncluded: mapIncludedItems(
      service.included_items,
      service.whats_included,
    ),
    goodToKnow,
    aboutExperience: service.description ?? '',
    cancellationPolicy: cancellation,
  };
};

const toRecommendationItem = (
  item: ApiRecommendationItem,
  byId: Map<string, ApiCategory>,
): RecommendationItem => {
  const category =
    byId.get(item.service.category_id) ??
    (item.category_slug
      ? {
          id: item.service.category_id,
          name: item.category_name ?? 'Service',
          slug: item.category_slug,
        }
      : null);
  const images = item.image_url ? [item.image_url] : [];
  return {
    service: toCatalog(item.service, category, images),
    categoryName: item.category_name,
    categorySlug: item.category_slug,
    imageUrl: item.image_url,
    reason: item.reason,
    matchType: item.match_type,
    compatibleWithSelection: item.compatible_with_selection,
  };
};

/**
 * First available cover image across a package's component services ('' when none).
 * Lookups run in parallel and are shared through `cache`, since packages often reuse
 * the same services.
 */
const firstServiceImage = async (
  serviceIds: string[],
  cache: Map<string, Promise<string[]>>,
): Promise<string> => {
  const lists = await Promise.all(
    serviceIds.map(serviceId => {
      let images = cache.get(serviceId);
      if (!images) {
        images = marketplaceService.listServiceImages(serviceId);
        cache.set(serviceId, images);
      }
      return images;
    }),
  );
  return lists.find(images => images.length)?.[0] ?? '';
};

export const catalogService = {
  async list(
    filters: CatalogFilters = {},
  ): Promise<ServiceResponse<CatalogService[]>> {
    return wrap(async () => {
      const categoriesRes = await marketplaceService.listCategories();
      const categories = categoriesRes.data ?? [];
      const bySlug = new Map(categories.map(c => [c.slug, c]));
      const byName = new Map(categories.map(c => [c.name, c]));

      let categoryId: string | undefined;
      if (filters.categorySlug) {
        categoryId = bySlug.get(filters.categorySlug)?.id;
      }

      const page = await marketplaceService.listServices({
        q: filters.search,
        category_id: categoryId,
        min_price:
          filters.minPrice && filters.minPrice > 0
            ? filters.minPrice
            : undefined,
        max_price:
          filters.maxPrice && filters.maxPrice < CATALOG_MAX_PRICE
            ? filters.maxPrice
            : undefined,
        sort:
          filters.sort && filters.sort !== 'recommended'
            ? filters.sort
            : undefined,
        page: 1,
        page_size: Math.min(100, filters.pageSize ?? DEFAULT_PAGE_SIZE),
      });
      if (page.error || !page.data) {
        throw new Error(page.error ?? 'Failed to load services');
      }

      let items: CatalogService[] = page.data.items.map(d => {
        const cat =
          bySlug.get(d.categorySlug) ??
          byName.get(d.category) ??
          categories.find(c => c.id === d.categorySlug) ??
          null;
        return {
          id: d.id,
          slug: d.id,
          title: d.displayName,
          categorySlug: cat?.slug ?? d.categorySlug,
          eventType: resolveEventType(cat?.slug ?? ''),
          description: d.description,
          price: d.budgetFrom,
          originalPrice: d.budgetFrom,
          bookingAmount: Math.max(19, Math.round(d.budgetFrom * 0.2)),
          rating: d.rating,
          reviewCount: 0,
          images: d.images,
          tags: d.tags,
          attributes: d.tags,
          whatsIncluded: mapIncludedItems(d.includedItems, d.whatsIncluded),
          goodToKnow: d.goodToKnow ?? [],
          aboutExperience: d.description,
          cancellationPolicy: d.cancellationPolicy ?? [],
        };
      });

      if (filters.eventType && filters.eventType !== 'all') {
        items = items.filter(item => item.eventType === filters.eventType);
      }
      if (filters.tags?.length) {
        items = items.filter(item =>
          filters.tags!.some(tag => item.tags.includes(tag)),
        );
      }
      if (filters.sort === 'price_asc') {
        items = [...items].sort((a, b) => a.price - b.price);
      } else if (filters.sort === 'price_desc') {
        items = [...items].sort((a, b) => b.price - a.price);
      }
      return items;
    });
  },

  async getBySlug(slug: string): Promise<ServiceResponse<CatalogService>> {
    return wrap(async () => {
      const res = await marketplaceService.getService(slug);
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Service not found');
      }
      const d = res.data;
      const categoriesRes = await marketplaceService.listCategories();
      const cat =
        (categoriesRes.data ?? []).find(c => c.id === d.raw.category_id) ??
        null;
      return toCatalog(d.raw, cat, d.images, d.imageMedia);
    });
  },

  async getManyBySlug(slugs: string[]): Promise<CatalogService[]> {
    const results = await Promise.all(
      slugs.map(async id => {
        const res = await catalogService.getBySlug(id);
        return res.data;
      }),
    );
    return results.filter((item): item is CatalogService => Boolean(item));
  },

  /** Pass the already-loaded `categorySlug` to skip re-fetching the product itself. */
  async getRelated(
    slug: string,
    categorySlug?: string,
  ): Promise<ServiceResponse<CatalogService[]>> {
    const category =
      categorySlug ?? (await catalogService.getBySlug(slug)).data?.categorySlug;
    const list = await catalogService.list(
      category ? { categorySlug: category } : {},
    );
    return {
      data: (list.data ?? []).filter(item => item.slug !== slug).slice(0, 5),
      error: list.error,
    };
  },

  async getRecommendations(
    serviceId: string,
    limit = 6,
  ): Promise<ServiceResponse<RecommendationItem[]>> {
    return wrap(async () => {
      const [recRes, catRes] = await Promise.all([
        marketplaceService.getServiceRecommendations(serviceId, limit),
        marketplaceService.listCategories(),
      ]);
      if (recRes.error || !recRes.data) {
        throw new Error(recRes.error ?? 'Failed to load recommendations');
      }
      const byId = new Map((catRes.data ?? []).map(c => [c.id, c]));
      return recRes.data.map(item => toRecommendationItem(item, byId));
    });
  },

  async getBatchRecommendations(
    serviceIds: string[],
    limit = 8,
    fallbackCategorySlug?: string,
  ): Promise<ServiceResponse<RecommendationItem[]>> {
    return wrap(async () => {
      if (!serviceIds.length) return [];
      const [recRes, catRes] = await Promise.all([
        marketplaceService.getBatchRecommendations(serviceIds, limit),
        marketplaceService.listCategories(),
      ]);
      if (!recRes.error && recRes.data && recRes.data.length > 0) {
        const byId = new Map((catRes.data ?? []).map(c => [c.id, c]));
        return recRes.data.map(item => toRecommendationItem(item, byId));
      }
      const excluded = new Set(serviceIds);
      const related = await catalogService.getRelated(
        serviceIds[0],
        fallbackCategorySlug,
      );
      return (related.data ?? [])
        .filter(item => !excluded.has(item.id))
        .slice(0, limit)
        .map(item => ({
          service: item,
          categoryName: item.tags[0] ?? null,
          categorySlug: item.categorySlug,
          imageUrl: item.images[0] ?? null,
          reason: 'Popular companion service for your celebration',
          matchType: 'complementary',
          compatibleWithSelection: true,
        }));
    });
  },

  async getCategories(): Promise<ServiceResponse<CatalogCategory[]>> {
    const wrapped = await wrap(async () => {
      const res = await marketplaceService.listCategories();
      if (res.error) throw new Error(res.error);
      return (res.data ?? [])
        .filter(c => c.is_active !== false)
        .map(c => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          eventType: resolveEventType(c.slug),
          icon: c.icon ?? 'Sparkles',
          serviceCount: c.service_count ?? 0,
          featuredOnHome: true,
        }));
    });
    if (wrapped.data && wrapped.data.length > 0) {
      return wrapped;
    }
    return { data: DEFAULT_CATEGORY_TILES, error: wrapped.error };
  },

  async getHeroSlides(): Promise<ServiceResponse<HeroSlide[]>> {
    return {
      data: [
        {
          id: 'hero-1',
          eyebrow: 'We design. You celebrate.',
          titleLead: 'Perfect Events,',
          titleAccent: 'Beautiful',
          titleTrail: 'Memories',
          subtitle:
            'Browse decoration categories and book services created by verified vendors.',
          image: photography.hero.wedding,
          imageLight: photography.hero.weddingLight,
          imageDark: photography.hero.weddingDark,
          objectPosition: 'center 45%',
          ctaHref: '/shop?event=wedding',
        },
        {
          id: 'hero-2',
          eyebrow: 'Curated venues & banquet halls',
          titleLead: 'Grand Venues,',
          titleAccent: 'Unforgettable',
          titleTrail: 'Evenings',
          subtitle:
            'Explore luxury farmhouses, ballrooms, and open lawns with transparent pricing and verified host reviews.',
          image: photography.hero.venue,
          imageLight: photography.hero.venueLight,
          imageDark: photography.hero.venueDark,
          objectPosition: 'center 40%',
          ctaHref: '/shop?category=venues',
        },
        {
          id: 'hero-3',
          eyebrow: 'Birthdays & milestones',
          titleLead: 'Magical Birthdays,',
          titleAccent: 'Crafted With',
          titleTrail: 'Joy',
          subtitle:
            'Custom theme decorations, balloon styling, and complete birthday setups starting from ₹2,999.',
          image: photography.hero.birthday,
          imageLight: photography.hero.birthdayLight,
          imageDark: photography.hero.birthdayDark,
          objectPosition: 'center 35%',
          ctaHref: '/shop?event=birthday',
        },
        {
          id: 'hero-4',
          eyebrow: 'Corporate events & conferences',
          titleLead: 'Flawless Corporate,',
          titleAccent: 'Professional',
          titleTrail: 'Staging',
          subtitle:
            'Seamless AV equipment, executive backdrops, and corporate gala staging managed by certified event professionals.',
          image: photography.hero.corporate,
          imageLight: photography.hero.corporateLight,
          imageDark: photography.hero.corporateDark,
          objectPosition: 'center 40%',
          ctaHref: '/shop?event=corporate',
        },
      ],
      error: null,
    };
  },

  /**
   * Vendor-created packages, as the public storefront shows them.
   *
   * A package has no image of its own, so the cover is borrowed from the first component
   * service that has one. When none of them has a photo the cover is left empty and the card
   * draws its own placeholder, rather than dropping in an unrelated stock photo.
   */
  async getPackages(): Promise<ServiceResponse<CatalogPackage[]>> {
    return wrap(async () => {
      const res = await marketplaceService.listPackages({ page_size: 24 });
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Failed to load packages');
      }
      const imageCache = new Map<string, Promise<string[]>>();
      return Promise.all(
        res.data.items.map(async pkg => {
          const image = await firstServiceImage(pkg.service_ids, imageCache);
          return {
            id: pkg.id,
            slug: pkg.id,
            name: pkg.name,
            description: pkg.description ?? '',
            startingPrice: Number(pkg.customer_price) || Number(pkg.price) || 0,
            image,
            serviceSlugs: pkg.service_ids,
            vendorName: pkg.vendor_name ?? '',
            individualTotal: Number(pkg.individual_total) || 0,
            savings: Number(pkg.savings) || 0,
          };
        }),
      );
    });
  },

  async getVenues(): Promise<ServiceResponse<VenueListing[]>> {
    return { data: [], error: null };
  },

  async getPreviousWork(): Promise<ServiceResponse<PreviousWorkItem[]>> {
    return { data: [], error: null };
  },

  async getTags(): Promise<ServiceResponse<string[]>> {
    const cats = await catalogService.getCategories();
    return {
      data: (cats.data ?? []).map(c => c.name),
      error: cats.error,
    };
  },
};
