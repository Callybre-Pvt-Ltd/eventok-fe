/** Quick-select chips and structured templates for vendor service creation. */

export const WHATS_INCLUDED_PRESETS = [
  'Complete theme & colour setup',
  'Balloon arch / backdrop',
  'Floral stage or mandap accents',
  'LED fairy lights / neon signage',
  'On-site setup & teardown team',
  'Furniture / props as listed',
  'Photo booth backdrop',
  'Entrance / welcome gate',
] as const;

export interface IncludedItemPreset {
  name: string;
  quantity: string;
  category: string;
}

export const STRUCTURED_ITEM_PRESETS: IncludedItemPreset[] = [
  { name: 'Organic Balloon Arch', quantity: '200 pcs', category: 'Balloons' },
  { name: 'Designer Backdrop Frame', quantity: '8×8 ft', category: 'Backdrop' },
  {
    name: 'Fresh Marigold & Floral Garlands',
    quantity: '10 strings',
    category: 'Florals',
  },
  {
    name: 'LED Fairy Curtain & Wash Lights',
    quantity: '4 units',
    category: 'Lighting',
  },
  {
    name: 'Neon Custom Text Signage',
    quantity: '1 sign',
    category: 'Lighting',
  },
  {
    name: 'Brass Urlis & Floating Petals',
    quantity: '2 sets',
    category: 'Props',
  },
  {
    name: 'Plush Bride/Groom / Sofa Seating',
    quantity: '1 set',
    category: 'Furniture',
  },
  {
    name: 'Cake Pedestal Table & Linen',
    quantity: '1 unit',
    category: 'Props',
  },
  {
    name: 'Professional Setup & Teardown Crew',
    quantity: '2 staff',
    category: 'Service',
  },
];

export const ITEM_CATEGORY_OPTIONS = [
  'Balloons',
  'Backdrop',
  'Florals',
  'Lighting',
  'Props',
  'Furniture',
  'Sound',
  'Service',
] as const;

export const CUSTOMIZABLE_ELEMENT_PRESETS = [
  'Balloons',
  'Drapes & Fabric',
  'Backdrop Panel',
  'Floral Accents',
  'Ribbons & Bows',
  'Lighting & Neon',
  'Seating Covers',
] as const;

export const GOOD_TO_KNOW_PRESETS = [
  'Setup team arrives 3–4 hours before event start',
  'Decoration stays up for ~4 hours (extensions on request)',
  'Customer arranges venue permission for adhesives',
  'Flower / balloon shades may vary with season',
  'Power point required near the setup area',
  'Indoor / outdoor availability as listed',
] as const;

export const CANCELLATION_PRESETS = [
  'Free cancellation up to 72 hours before the event',
  '50% booking amount retained between 72 and 24 hours',
  'Booking amount non-refundable within 24 hours of the event',
  'Refunds to original payment method in 5–7 working days',
  'Date change allowed once with 48 hours notice',
] as const;

export const MAX_SERVICE_IMAGES = 10;
