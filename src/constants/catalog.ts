import type {
  CatalogCategory,
  CatalogEventType,
  CatalogSortOption,
} from '@/types/catalog';

export const DEFAULT_CATEGORY_TILES: CatalogCategory[] = [
  {
    id: 'cat-anniversary',
    name: 'Anniversary Decor',
    slug: 'anniversary-decor',
    eventType: 'anniversary',
    icon: 'Sparkles',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-baby-shower',
    name: 'Baby Shower & Naming',
    slug: 'baby-shower-naming',
    eventType: 'baby-shower',
    icon: 'Baby',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-balloon',
    name: 'Balloon Decor',
    slug: 'balloon-decor',
    eventType: 'birthday',
    icon: 'PartyPopper',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-birthday',
    name: 'Birthday Decorations',
    slug: 'birthday-decorations',
    eventType: 'birthday',
    icon: 'Cake',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-corporate',
    name: 'Corporate & Office Events',
    slug: 'corporate-office-events',
    eventType: 'corporate',
    icon: 'Building2',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-engagement',
    name: 'Engagement & Ring Ceremony',
    slug: 'engagement-ring-ceremony',
    eventType: 'wedding',
    icon: 'Heart',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-entrance',
    name: 'Entrance & Welcome Gate',
    slug: 'entrance-welcome-gate',
    eventType: 'wedding',
    icon: 'DoorOpen',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-floral',
    name: 'Floral Decor',
    slug: 'floral-decor',
    eventType: 'wedding',
    icon: 'Flower',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-haldi',
    name: 'Haldi & Mehendi',
    slug: 'haldi-mehendi',
    eventType: 'wedding',
    icon: 'Flower2',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-roka',
    name: 'Roka Ceremony',
    slug: 'roka-ceremony',
    eventType: 'wedding',
    icon: 'Heart',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-cakes',
    name: 'Birthday Cakes & Desserts',
    slug: 'cakes-desserts',
    eventType: 'birthday',
    icon: 'Cake',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-led-neon',
    name: 'LED & Neon Decor',
    slug: 'led-neon-decor',
    eventType: 'birthday',
    icon: 'Lightbulb',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-photography',
    name: 'Photography & Videography',
    slug: 'photography-videography',
    eventType: 'wedding',
    icon: 'Camera',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-return-gifts',
    name: 'Return Gifts & Favors',
    slug: 'return-gifts',
    eventType: 'birthday',
    icon: 'Gift',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-catering',
    name: 'Catering & Food Counters',
    slug: 'catering-food-counters',
    eventType: 'wedding',
    icon: 'UtensilsCrossed',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-home',
    name: 'Home Decoration',
    slug: 'home-decoration',
    eventType: 'home-decoration',
    icon: 'Home',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-lighting',
    name: 'Lighting & Ambiance',
    slug: 'lighting-ambiance',
    eventType: 'wedding',
    icon: 'Lightbulb',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-photo',
    name: 'Photo Booth & Props',
    slug: 'photo-booth-props',
    eventType: 'birthday',
    icon: 'Camera',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-stage',
    name: 'Stage & Backdrop',
    slug: 'stage-backdrop',
    eventType: 'wedding',
    icon: 'Clapperboard',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-tent',
    name: 'Tent & Outdoor Setup',
    slug: 'tent-outdoor-setup',
    eventType: 'wedding',
    icon: 'Tent',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-theme',
    name: 'Theme Parties',
    slug: 'theme-parties',
    eventType: 'birthday',
    icon: 'Palette',
    serviceCount: 0,
    featuredOnHome: true,
  },
  {
    id: 'cat-wedding',
    name: 'Wedding Decorations',
    slug: 'wedding-decorations',
    eventType: 'wedding',
    icon: 'Gem',
    serviceCount: 0,
    featuredOnHome: true,
  },
];

export const CATALOG_MAX_PRICE = 150000;

export const BUDGET_PRESETS: {
  id: string;
  labelKey: string;
  min: number;
  max: number;
}[] = [
  {
    id: 'any',
    labelKey: 'storefront.budgetAny',
    min: 0,
    max: CATALOG_MAX_PRICE,
  },
  { id: 'under-5k', labelKey: 'storefront.budgetUnder5k', min: 0, max: 5000 },
  { id: '5k-15k', labelKey: 'storefront.budget5kTo15k', min: 5000, max: 15000 },
  {
    id: '15k-35k',
    labelKey: 'storefront.budget15kTo35k',
    min: 15000,
    max: 35000,
  },
  {
    id: '35k-plus',
    labelKey: 'storefront.budget35kPlus',
    min: 35000,
    max: CATALOG_MAX_PRICE,
  },
];

export const SORT_OPTIONS: {
  value: CatalogSortOption;
  labelKey: string;
}[] = [
  { value: 'recommended', labelKey: 'storefront.sortRecommended' },
  { value: 'price_asc', labelKey: 'storefront.sortPriceAsc' },
  { value: 'price_desc', labelKey: 'storefront.sortPriceDesc' },
  { value: 'newest', labelKey: 'storefront.sortNewest' },
];

export const CART_STORAGE_KEY = 'eventok.cart.v1';
export const EVENT_DATE_STORAGE_KEY = 'eventok.event-date.v1';
export const RECENTLY_VIEWED_STORAGE_KEY = 'eventok.viewed.v1';
export const RECENT_SEARCHES_STORAGE_KEY = 'eventok.searches.v1';

export const EVENT_TYPE_FILTERS: {
  value: CatalogEventType | 'all';
  labelKey: string;
}[] = [
  { value: 'all', labelKey: 'storefront.eventAll' },
  { value: 'wedding', labelKey: 'storefront.navWedding' },
  { value: 'birthday', labelKey: 'storefront.navBirthday' },
  { value: 'anniversary', labelKey: 'storefront.navAnniversary' },
  { value: 'baby-shower', labelKey: 'storefront.navBabyShower' },
  { value: 'corporate', labelKey: 'storefront.eventCorporate' },
  { value: 'home-decoration', labelKey: 'storefront.eventHomeDecor' },
];

export const PDP_TABS = [
  'whatsIncluded',
  'goodToKnow',
  'aboutExperience',
  'cancellationPolicy',
] as const;

export type PdpTab = (typeof PDP_TABS)[number];
