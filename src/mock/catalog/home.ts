import type {
  CatalogPackage,
  HeroSlide,
  PreviousWorkItem,
  VenueListing,
} from '@/types/catalog';

const IMG = (file: string) => `/images/events/${file}`;

export const mockHeroSlides: HeroSlide[] = [
  {
    id: 'hero-1',
    eyebrow: 'We design. You celebrate.',
    titleLead: 'Perfect Events,',
    titleAccent: 'Beautiful',
    titleTrail: 'Memories',
    subtitle:
      'Browse decoration categories and book services created by verified vendors.',
    image: IMG('indian-mandap-hero.webp'),
    imageLight: IMG('indian-mandap-hero.webp'),
    imageDark: IMG('indian-entry-gate.webp'),
    objectPosition: '75% 35%',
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
    image: IMG('indian-heritage-courtyard.webp'),
    imageLight: IMG('indian-heritage-courtyard.webp'),
    imageDark: IMG('indian-rooftop-cafe.webp'),
    objectPosition: '70% 40%',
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
    image: IMG('indian-birthday-room.webp'),
    imageLight: IMG('indian-birthday-room.webp'),
    imageDark: IMG('indian-birthday-room.webp'),
    objectPosition: '75% 30%',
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
    image: IMG('indian-corporate-gala.webp'),
    imageLight: IMG('indian-corporate-gala.webp'),
    imageDark: IMG('indian-corporate-gala.webp'),
    objectPosition: '75% 35%',
    ctaHref: '/shop?event=corporate',
  },
];

export const mockPackages: CatalogPackage[] = [
  {
    id: 'pk-1',
    slug: 'complete-wedding-package',
    name: 'Complete Royal Wedding Package',
    description:
      'Mandap decor, royal stage, ambient lighting and bridal make-up in one bundled suite.',
    startingPrice: 149999,
    image: IMG('indian-mandap-hero.webp'),
    serviceTitles: [
      'royal-mandap-floral-setup',
      'reception-stage-grand-theme',
      'haldi-marigold-decoration',
      'cinematic-wedding-film-photography',
    ],
    vendorName: 'Priya Events Studio',
    individualTotal: 185000,
    savings: 35001,
  },
  {
    id: 'pk-2',
    slug: 'birthday-party-package',
    name: 'Mega Birthday Party Package',
    description:
      'Theme organic balloon arch, LED neon number, cake table styling and return gifts.',
    startingPrice: 9999,
    image: IMG('indian-birthday-room.webp'),
    serviceTitles: ['neon-balloon-arch-setup', 'first-birthday-jungle-theme'],
    vendorName: 'EventOK Studio',
    individualTotal: 12999,
    savings: 3000,
  },
  {
    id: 'pk-3',
    slug: 'anniversary-romance-package',
    name: 'Candlelight Romance Package',
    description:
      'Canopy bed drapes, rose petals, rooftop candlelight dinner and private photo moment wall.',
    startingPrice: 14999,
    image: IMG('indian-anniversary-room.webp'),
    serviceTitles: [
      'romantic-candlelight-room-decor',
      'candle-light-dinner-terrace',
    ],
    vendorName: 'EventOK Studio',
    individualTotal: 18999,
    savings: 4000,
  },
  {
    id: 'pk-4',
    slug: 'baby-shower-package',
    name: 'Pastel Dreams Baby Shower Package',
    description:
      'Pastel organic backdrop, cloud props, mom-to-be seating decor and welcome sign.',
    startingPrice: 11999,
    image: IMG('indian-baby-shower.webp'),
    serviceTitles: ['pastel-baby-shower-setup', 'welcome-baby-boy-decor'],
    vendorName: 'EventOK Studio',
    individualTotal: 14999,
    savings: 3000,
  },
];

export const mockVenues: VenueListing[] = [
  {
    id: 'v-1',
    name: 'The Terrace Story',
    location: 'Koregaon Park, Pune',
    tag: 'Pure Veg',
    startingPricePerPerson: 799,
    image: IMG('indian-rooftop-cafe.webp'),
  },
  {
    id: 'v-2',
    name: 'Cafe Lumière',
    location: 'Bandra West, Mumbai',
    tag: 'Rooftop',
    startingPricePerPerson: 1099,
    image: IMG('indian-rooftop-cafe.webp'),
  },
  {
    id: 'v-3',
    name: 'Banyan Courtyard',
    location: 'Indiranagar, Bengaluru',
    tag: 'Outdoor Lawn',
    startingPricePerPerson: 949,
    image: IMG('indian-heritage-courtyard.webp'),
  },
  {
    id: 'v-4',
    name: 'Studio 21 Lounge',
    location: 'Hitech City, Hyderabad',
    tag: 'Private Hall',
    startingPricePerPerson: 1299,
    image: IMG('indian-corporate-gala.webp'),
  },
];

export const mockPreviousWork: PreviousWorkItem[] = [
  {
    id: 'pw-1',
    caption: 'Rohit & Sneha • Jaipur Sangeet',
    image: IMG('indian-sangeet-couple.webp'),
  },
  {
    id: 'pw-2',
    caption: 'Aditya & Ritu • Royal Varmala',
    image: IMG('indian-wedding-varmala-couple.webp'),
  },
  {
    id: 'pw-3',
    caption: 'Aarav’s 1st Birthday • Safari Wonderland',
    image: IMG('indian-birthday-room.webp'),
  },
  {
    id: 'pw-4',
    caption: 'Meera’s Haldi • Marigold Canopy',
    image: IMG('indian-haldi-marigold.webp'),
  },
  {
    id: 'pw-5',
    caption: '25th Silver Jubilee • Skyline Terrace',
    image: IMG('indian-varmala-stage.webp'),
  },
  {
    id: 'pw-6',
    caption: 'Tanya’s Baby Shower • Pastel Cloud Theme',
    image: IMG('indian-baby-shower.webp'),
  },
];
