import type { CatalogService } from '@/types/catalog';

export interface CustomizeTrack {
  id: string;
  labelKey: string;
  slugs: readonly string[];
  keywords: readonly string[];
}

export const WEDDING_CUSTOMIZE_TRACKS: readonly CustomizeTrack[] = [
  {
    id: 'all',
    labelKey: 'planner.trackAll',
    slugs: [],
    keywords: [],
  },
  {
    id: 'venue',
    labelKey: 'planner.trackVenue',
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
    labelKey: 'planner.trackStage',
    slugs: ['stage-backdrop'],
    keywords: ['stage', 'backdrop', 'varmala', 'mandap'],
  },
  {
    id: 'decoration',
    labelKey: 'planner.trackDecoration',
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
    labelKey: 'planner.trackCatering',
    slugs: ['catering-food-counters', 'cakes-desserts'],
    keywords: ['catering', 'food', 'buffet', 'chaat', 'menu', 'dinner', 'cake'],
  },
  {
    id: 'photography',
    labelKey: 'planner.trackPhotography',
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
    labelKey: 'planner.trackDj',
    slugs: ['dj-sound', 'entertainment-artists', 'lighting-ambiance'],
    keywords: ['dj', 'sound', 'music', 'band', 'artist', 'anchor', 'truss'],
  },
  {
    id: 'entry',
    labelKey: 'planner.trackEntry',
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

/** `value` is what the API stores, so it stays in English whatever the page language. */
export const EVENT_TYPE_OPTIONS = [
  { value: 'Wedding', labelKey: 'planner.eventWedding' },
  { value: 'Reception', labelKey: 'planner.eventReception' },
  { value: 'Haldi & Mehndi', labelKey: 'planner.eventHaldi' },
  { value: 'Sangeet', labelKey: 'planner.eventSangeet' },
  { value: 'Engagement & Roka', labelKey: 'planner.eventEngagement' },
  { value: 'Anniversary', labelKey: 'planner.eventAnniversary' },
  { value: 'Birthday', labelKey: 'planner.eventBirthday' },
  { value: 'Corporate Event', labelKey: 'planner.eventCorporate' },
] as const;

export const GUEST_COUNT_PRESETS = [100, 250, 500, 800, 1200] as const;

export const BUDGET_PRESETS = [
  { id: 'all', max: null },
  { id: '50k', max: 50000 },
  { id: '1l', max: 100000 },
  { id: '2l5', max: 250000 },
] as const;

export const PACKAGE_TIERS = [
  { id: 'all', labelKey: 'planner.tierAll' },
  { id: 'essential', labelKey: 'planner.tierEssential' },
  { id: 'classic', labelKey: 'planner.tierClassic' },
  { id: 'royal', labelKey: 'planner.tierRoyal' },
  { id: 'vendor_bundle', labelKey: 'planner.tierVendorBundle' },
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
