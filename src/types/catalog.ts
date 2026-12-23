export type CatalogEventType =
  | 'wedding'
  | 'birthday'
  | 'anniversary'
  | 'baby-shower'
  | 'corporate'
  | 'home-decoration';

export interface CatalogCategory {
  id: string;
  name: string;
  slug: string;
  eventType: CatalogEventType;
  icon: string;
  serviceCount: number;
  featuredOnHome: boolean;
}

export interface IncludedItem {
  name: string;
  quantity?: string | null;
  category?: string | null;
}

export interface CatalogIncludedItem {
  label: string;
  included: boolean;
  quantity?: string | null;
  category?: string | null;
}

export interface CartAddonSelection {
  addonId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface CatalogService {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  eventType: CatalogEventType;
  description: string;
  price: number;
  originalPrice: number;
  bookingAmount: number;
  rating: number;
  reviewCount: number;
  images: string[];
  tags: string[];
  attributes: string[];
  whatsIncluded: CatalogIncludedItem[];
  goodToKnow: string[];
  aboutExperience: string;
  cancellationPolicy: string[];
  isNew?: boolean;
}

export interface RecommendationItem {
  service: CatalogService;
  categoryName: string | null;
  categorySlug: string | null;
  imageUrl: string | null;
  reason: string;
  matchType: string;
  compatibleWithSelection: boolean;
}

export interface SearchSuggestion {
  kind: 'category' | 'service';
  id: string;
  label: string;
  to: string;
}

export interface CatalogPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  startingPrice: number;
  image: string;
  serviceTitles: string[];
  /** Business name of the vendor who curated the bundle. */
  /** Sum of the component services' own prices, for the strike-through comparison. */
  individualTotal: number;
  savings: number;
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  titleTrail: string;
  subtitle: string;
  image: string;
  imageLight?: string;
  imageDark?: string;
  objectPosition?: string;
  ctaHref: string;
}

export interface VenueListing {
  id: string;
  name: string;
  location: string;
  tag: string;
  startingPricePerPerson: number;
  image: string;
}

export interface PreviousWorkItem {
  id: string;
  caption: string;
  image: string;
}

export type CatalogSortOption =
  | 'recommended'
  | 'price_asc'
  | 'price_desc'
  | 'newest';

export interface CatalogFilters {
  search?: string;
  eventType?: CatalogEventType | 'all';
  categorySlug?: string;
  tags?: string[];
  minPrice?: number;
  maxPrice?: number;
  sort?: CatalogSortOption;
  hasPhotosOnly?: boolean;
  hasInclusionsOnly?: boolean;
  hasPolicyOnly?: boolean;
  pageSize?: number;
}

export interface CartLine {
  serviceSlug: string;
  eventDate?: string;
  addons?: CartAddonSelection[];
}
