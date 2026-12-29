import { apiRequest } from '@/api/client';
import { CATALOG_MAX_PRICE, DEFAULT_CATEGORY_TILES } from '@/constants/catalog';
import { photography } from '@/design-system/tokens/photography';
import {
  marketplaceService,
  type ApiCategory,
  type ApiIncludedItem,
  type ApiRecommendationItem,
  type ApiService,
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
  SearchSuggestion,
} from '@/types/catalog';
import type { ServiceResponse } from '@/types';
import { fetchAllPages } from '@/utils/fetch-all-pages';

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

const toCatalog = (
  service: ApiService,
  category?: Pick<ApiCategory, 'id' | 'name' | 'slug'> | null,
  images: string[] = [],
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

export const catalogService = {
  async list(
    filters: CatalogFilters = {},
  ): Promise<ServiceResponse<CatalogService[]> & { isClosestMatch: boolean }> {
    let isClosestMatch = false;
    const result = await wrap(async () => {
      const categoriesRes = await marketplaceService.listCategories();
      const categories = categoriesRes.data ?? [];
      const bySlug = new Map(categories.map(c => [c.slug, c]));
      const byName = new Map(categories.map(c => [c.name, c]));

      let categoryId: string | undefined;
      if (filters.categorySlug) {
        categoryId = bySlug.get(filters.categorySlug)?.id;
      }

      const query = {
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
      };
      const fetchPage = async (paging: { page: number; page_size: number }) => {
        const res = await marketplaceService.listServices({
          ...query,
          ...paging,
        });
        if (res.error || !res.data) {
          throw new Error(res.error ?? 'Failed to load services');
        }
        isClosestMatch = res.data.isClosestMatch;
        return res.data;
      };
      // Filters below run in the browser, so without a `pageSize` every service is needed.
      const cards = filters.pageSize
        ? (await fetchPage({ page: 1, page_size: filters.pageSize })).items
        : await fetchAllPages(fetchPage);

      let items: CatalogService[] = cards.map(d => {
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
    return { ...result, isClosestMatch };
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
      return toCatalog(d.raw, cat, d.images);
    });
  },

  /** In the order asked for. A service that is no longer offered is left out. */
  async getManyBySlug(slugs: string[]): Promise<CatalogService[]> {
    if (!slugs.length) return [];
    const [servicesRes, categoriesRes] = await Promise.all([
      marketplaceService.listServicesByIds(slugs),
      marketplaceService.listCategories(),
    ]);
    if (servicesRes.error) throw new Error(servicesRes.error);
    const categories = new Map(
      (categoriesRes.data ?? []).map(category => [category.id, category]),
    );
    const services = new Map(
      (servicesRes.data ?? []).map(service => [
        service.id,
        toCatalog(
          service,
          categories.get(service.category_id),
          service.image_urls ?? [],
        ),
      ]),
    );
    return slugs
      .map(slug => services.get(slug))
      .filter(service => service !== undefined);
  },

  async getRelated(
    serviceId: string,
  ): Promise<
    ServiceResponse<Record<'similar' | 'goesWell', RecommendationItem[]>>
  > {
    return wrap(async () => {
      const [relatedRes, categoriesRes] = await Promise.all([
        marketplaceService.getRelatedServices(serviceId),
        marketplaceService.listCategories(),
      ]);
      if (relatedRes.error || !relatedRes.data) {
        throw new Error(relatedRes.error ?? 'Failed to load related services');
      }
      const byId = new Map((categoriesRes.data ?? []).map(c => [c.id, c]));
      return {
        similar: relatedRes.data.similar.map(item =>
          toRecommendationItem(item, byId),
        ),
        goesWell: relatedRes.data.goes_well.map(item =>
          toRecommendationItem(item, byId),
        ),
      };
    });
  },

  async getBatchRecommendations(
    serviceIds: string[],
    limit = 8,
  ): Promise<ServiceResponse<RecommendationItem[]>> {
    return wrap(async () => {
      if (!serviceIds.length) return [];
      const [recRes, catRes] = await Promise.all([
        marketplaceService.getBatchRecommendations(serviceIds, limit),
        marketplaceService.listCategories(),
      ]);
      if (recRes.error) throw new Error(recRes.error);
      const byId = new Map((catRes.data ?? []).map(c => [c.id, c]));
      return (recRes.data ?? []).map(item => toRecommendationItem(item, byId));
    });
  },

  /** Suggestions while typing: categories first, since they lead to more to choose from. */
  async suggest(term: string): Promise<SearchSuggestion[]> {
    const [found, categoriesRes] = await Promise.all([
      marketplaceService.suggestSearches(term),
      marketplaceService.listCategories(),
    ]);
    const slugs = new Map(
      (categoriesRes.data ?? []).map(category => [category.id, category.slug]),
    );
    const suggestions = (found.data ?? []).flatMap(item => {
      if (item.type === 'service') {
        return {
          kind: 'service' as const,
          id: item.id,
          label: item.label,
          to: `/product/${item.id}`,
        };
      }
      const slug = slugs.get(item.id);
      return item.type === 'category' && slug
        ? {
            kind: 'category' as const,
            id: item.id,
            label: item.label,
            to: `/category/${slug}`,
          }
        : [];
    });
    return suggestions.sort((a, b) => a.kind.localeCompare(b.kind));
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
    const defaults: HeroSlide[] = [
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
        id: 'hero-3',
        eyebrow: 'Birthdays & milestones',
        titleLead: 'Magical Birthdays,',
        titleAccent: 'Crafted With',
        titleTrail: 'Joy',
        subtitle:
          'Theme decorations, balloon styling and complete birthday setups.',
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
          'Stages, backdrops and sound for office parties, launches and conferences.',
        image: photography.hero.corporate,
        imageLight: photography.hero.corporateLight,
        imageDark: photography.hero.corporateDark,
        objectPosition: 'center 40%',
        ctaHref: '/shop?event=corporate',
      },
    ];

    try {
      const remote = await apiRequest<
        {
          id: string;
          eyebrow: string;
          title_lead: string;
          title_accent: string;
          title_trail: string;
          subtitle: string;
          cta_href: string;
          object_position: string;
          image_url: string;
        }[]
      >('/hero-slides', { auth: false });
      const customSlides: HeroSlide[] = (remote ?? [])
        .filter(item => Boolean(item.image_url))
        .map(item => ({
          id: `custom-${item.id}`,
          eyebrow: item.eyebrow,
          titleLead: item.title_lead,
          titleAccent: item.title_accent,
          titleTrail: item.title_trail,
          subtitle: item.subtitle,
          image: item.image_url,
          imageLight: item.image_url,
          imageDark: item.image_url,
          objectPosition: item.object_position || 'center 40%',
          ctaHref: item.cta_href || '/shop',
        }));
      return { data: [...customSlides, ...defaults], error: null };
    } catch {
      return { data: defaults, error: null };
    }
  },

  /**
   * Vendor-created packages, as the public storefront shows them.
   *
   * A package has no image of its own, so the API lends it a component service's cover. When none of them has a photo the cover is left empty and the card
   * draws its own placeholder, rather than dropping in an unrelated stock photo.
   */
  async getPackages(): Promise<ServiceResponse<CatalogPackage[]>> {
    return wrap(async () => {
      const res = await marketplaceService.listPackages({ page_size: 24 });
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Failed to load packages');
      }
      return res.data.items.map(pkg => ({
        id: pkg.id,
        slug: pkg.id,
        name: pkg.name,
        description: pkg.description ?? '',
        startingPrice: Number(pkg.customer_price) || Number(pkg.price) || 0,
        image: pkg.image_url ?? '',
        serviceTitles: pkg.service_titles ?? [],
        individualTotal: Number(pkg.individual_total) || 0,
        savings: Number(pkg.savings) || 0,
      }));
    });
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
