import type { CatalogService } from '@/types/catalog';

export type BookingMode = 'smart' | 'custom';
export type WizardStep = 1 | 2 | 3 | 4;

export interface CustomizeTrack {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  slugs: readonly string[];
  keywords: readonly string[];
}

export const WEDDING_CUSTOMIZE_TRACKS: readonly CustomizeTrack[] = [
  {
    id: 'all',
    label: 'All Services',
    shortLabel: 'All',
    description: 'Browse every verified wedding & celebration service',
    slugs: [],
    keywords: [],
  },
  {
    id: 'venue',
    label: 'Venue & Tent',
    shortLabel: 'Venue',
    description: 'Banquets, heritage lawns, cafes, marquee & tent setups',
    slugs: [
      'venues-banquet',
      'tent-outdoor',
      'tent-outdoor-setup',
      'event-setup-tent-house',
    ],
    keywords: ['venue', 'banquet', 'lawn', 'tent', 'marquee', 'cafe', 'resort'],
  },
  {
    id: 'stage',
    label: 'Stage & Mandap',
    shortLabel: 'Stage',
    description: 'Varmala stages, wedding mandaps & luxury couple seating',
    slugs: ['stage-backdrop'],
    keywords: ['stage', 'backdrop', 'varmala', 'mandap'],
  },
  {
    id: 'decoration',
    label: 'Decoration & Floral',
    shortLabel: 'Decoration',
    description: 'Floral themes, Haldi & Mehndi decor, drapes & lighting',
    slugs: [
      'wedding-decorations',
      'floral-decor',
      'haldi-mehendi',
      'decoration-ambiance',
      'lighting-ambiance',
      'balloon-decor',
      'home-decoration',
    ],
    keywords: [
      'decor',
      'floral',
      'flower',
      'haldi',
      'mehndi',
      'mandap',
      'light',
    ],
  },
  {
    id: 'catering',
    label: 'Catering & Dining',
    shortLabel: 'Catering',
    description: 'Buffets, live chaat counters, mocktails & wedding desserts',
    slugs: ['catering-food-counters', 'cakes-desserts'],
    keywords: ['catering', 'food', 'buffet', 'chaat', 'menu', 'dinner', 'cake'],
  },
  {
    id: 'photography',
    label: 'Photography & Video',
    shortLabel: 'Photography',
    description: 'Candid photographers, cinematic films, drone & photo booths',
    slugs: [
      'photography-videography',
      'photography-setup',
      'photo-booth-props',
    ],
    keywords: [
      'photo',
      'video',
      'candid',
      'cinematic',
      'drone',
      'film',
      'booth',
    ],
  },
  {
    id: 'dj',
    label: 'DJ & Sound',
    shortLabel: 'DJ & Sound',
    description: 'DJ console, dance floor lighting truss, emcee & live artists',
    slugs: ['dj-sound', 'entertainment-artists', 'lighting-ambiance'],
    keywords: ['dj', 'sound', 'music', 'band', 'artist', 'anchor', 'truss'],
  },
  {
    id: 'entry',
    label: 'Wedding Entry',
    shortLabel: 'Entry',
    description: 'Welcome gates, cold pyro aisles, baraat & engagement entries',
    slugs: [
      'entrance-welcome',
      'entrance-welcome-gate',
      'engagement-decor',
      'engagement-ring-ceremony',
      'roka-ceremony',
    ],
    keywords: ['entry', 'welcome', 'gate', 'baraat', 'pyro', 'aisle', 'roka'],
  },
];

export function resolveServiceTrackId(service: CatalogService): string {
  const cat = service.categorySlug.toLowerCase();
  const text = `${service.title} ${service.description}`.toLowerCase();

  for (const track of WEDDING_CUSTOMIZE_TRACKS) {
    if (track.id === 'all') continue;
    if (track.slugs.includes(cat)) return track.id;
  }
  for (const track of WEDDING_CUSTOMIZE_TRACKS) {
    if (track.id === 'all') continue;
    if (track.keywords.some(kw => text.includes(kw))) return track.id;
  }
  return 'decoration';
}

export function matchesCustomizeTrack(
  service: CatalogService,
  trackId: string,
): boolean {
  if (trackId === 'all') return true;
  const track = WEDDING_CUSTOMIZE_TRACKS.find(item => item.id === trackId);
  if (!track) return true;
  const cat = service.categorySlug.toLowerCase();
  if (track.slugs.includes(cat)) return true;
  const text = `${service.title} ${service.description}`.toLowerCase();
  return track.keywords.some(kw => text.includes(kw));
}

export const EVENT_TYPE_OPTIONS = [
  'Wedding',
  'Reception',
  'Haldi & Mehndi',
  'Sangeet',
  'Engagement & Roka',
  'Anniversary',
  'Birthday',
  'Corporate Event',
] as const;

export const GUEST_COUNT_PRESETS = [100, 250, 500, 800, 1200] as const;

export const BUDGET_PRESETS = [
  { id: 'all', label: 'Any Budget', max: null },
  { id: '50k', label: 'Under ₹50,000', max: 50000 },
  { id: '1l', label: 'Under ₹1,00,000', max: 100000 },
  { id: '2l5', label: 'Under ₹2,50,000', max: 250000 },
] as const;

export const QUICK_CITIES = [
  'Jaipur',
  'Udaipur',
  'Indore',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Bhopal',
] as const;
