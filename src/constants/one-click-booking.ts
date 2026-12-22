import type { CatalogService } from '@/types/catalog';

export interface CustomizeTrack {
  id: string;
  labelKey: string;
  /** One line on what this kind of service covers. */
  hintKey?: string;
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
    hintKey: 'planner.trackVenueHint',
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
    hintKey: 'planner.trackStageHint',
    slugs: ['stage-backdrop'],
    keywords: ['stage', 'backdrop', 'varmala', 'mandap'],
  },
  {
    id: 'decoration',
    labelKey: 'planner.trackDecoration',
    hintKey: 'planner.trackDecorationHint',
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
    hintKey: 'planner.trackCateringHint',
    slugs: ['catering-food-counters', 'cakes-desserts'],
    keywords: ['catering', 'food', 'buffet', 'chaat', 'menu', 'dinner', 'cake'],
  },
  {
    id: 'photography',
    labelKey: 'planner.trackPhotography',
    hintKey: 'planner.trackPhotographyHint',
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
    hintKey: 'planner.trackDjHint',
    slugs: ['dj-sound', 'entertainment-artists', 'lighting-ambiance'],
    keywords: ['dj', 'sound', 'music', 'band', 'artist', 'anchor', 'truss'],
  },
  {
    id: 'entry',
    labelKey: 'planner.trackEntry',
    hintKey: 'planner.trackEntryHint',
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

export const BUDGET_PRESETS = [
  { id: 'all', max: null },
  { id: '50k', max: 50000 },
  { id: '1l', max: 100000 },
  { id: '2l5', max: 250000 },
] as const;

/** Which events each built-in package is made for. A vendor's own package fits any event. */
export const PACKAGE_EVENTS: Record<string, readonly string[]> = {
  Wedding: ['Wedding', 'Reception'],
  'Haldi & Sangeet': ['Haldi & Mehndi', 'Sangeet', 'Engagement'],
};
