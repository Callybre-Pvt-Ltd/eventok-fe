/**
 * EVENTOK DESIGN SYSTEM — Photography
 *
 * Photography over illustration. Real events. Real emotion.
 * Every image treatment defined here — never ad-hoc overlays.
 */

export const aspectRatios = {
  hero: '16 / 10',
  card: '4 / 5',
  cardWide: '3 / 2',
  gallery: '1 / 1',
  galleryTall: '3 / 4',
  banner: '21 / 9',
  portrait: '2 / 3',
} as const;

export type AspectRatio = keyof typeof aspectRatios;

export const photoTreatment = {
  /** Standard card — subtle zoom on hover */
  card: { objectFit: 'cover' as const, objectPosition: 'center' },
  /** Hero — show atmosphere */
  hero: { objectFit: 'cover' as const, objectPosition: 'center 30%' },
  /** Faces — weddings, portraits */
  portrait: { objectFit: 'cover' as const, objectPosition: 'center 20%' },
  /** Food, decor detail */
  detail: { objectFit: 'cover' as const, objectPosition: 'center' },
} as const;

/** Curated EventOK photography — Indian weddings, ceremonies, and celebrations */
export const photography = {
  hero: {
    wedding: '/images/events/indian-mandap-hero.webp',
    weddingLight: '/images/events/indian-mandap-hero.webp',
    weddingDark: '/images/events/indian-entry-gate.webp',
    venue: '/images/events/indian-heritage-courtyard.webp',
    venueLight: '/images/events/indian-heritage-courtyard.webp',
    venueDark: '/images/events/indian-rooftop-cafe.webp',
    birthday: '/images/events/indian-birthday-room.webp',
    birthdayLight: '/images/events/indian-birthday-room.webp',
    birthdayDark: '/images/events/indian-birthday-room.webp',
    corporate: '/images/events/indian-corporate-gala.webp',
    corporateLight: '/images/events/indian-corporate-gala.webp',
    corporateDark: '/images/events/indian-corporate-gala.webp',
  },
  weddings: [
    '/images/events/indian-varmala-stage.webp',
    '/images/events/indian-sagai-engagement.webp',
    '/images/events/indian-haldi-marigold.webp',
    '/images/events/indian-mehndi-lounge.webp',
  ],
  birthdays: [
    '/images/events/indian-birthday-room.webp',
    '/images/events/indian-celebration-cake.webp',
    '/images/events/indian-baby-shower.webp',
  ],
  corporate: [
    '/images/events/indian-corporate-gala.webp',
    '/images/events/indian-heritage-courtyard.webp',
    '/images/events/indian-rooftop-cafe.webp',
  ],
  anniversary: [
    '/images/events/indian-anniversary-room.webp',
    '/images/events/indian-rooftop-cafe.webp',
  ],
  gallery: [
    '/images/events/indian-sangeet-couple.webp',
    '/images/events/indian-bridal-varmala.webp',
    '/images/events/indian-entry-gate.webp',
    '/images/events/indian-banquet-catering.webp',
    '/images/events/indian-wedding-varmala-couple.webp',
    '/images/events/indian-diwali-rangoli.webp',
  ],
} as const;
