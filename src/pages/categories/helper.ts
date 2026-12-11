import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { categoryService } from '@/services';

const IMG = (file: string) => `/images/events/${file}`;

/** Authentic Indian celebration photo mapping for all EventOK categories */
const CATEGORY_PHOTOS: Record<string, string> = {
  // Weddings & Traditional
  'mandap-decoration': IMG('indian-mandap-hero.webp'),
  'wedding-decorations': IMG('indian-mandap-hero.webp'),
  'wedding-decoration': IMG('indian-mandap-hero.webp'),
  wedding: IMG('indian-mandap-hero.webp'),
  'mandap-stage-decor': IMG('indian-varmala-stage.webp'),
  'mandap-and-stage-decor': IMG('indian-varmala-stage.webp'),
  'stage-decoration': IMG('indian-varmala-stage.webp'),
  'stage-backdrop': IMG('indian-varmala-stage.webp'),
  'engagement-decor': IMG('indian-sagai-engagement.webp'),
  'engagement-ring-ceremony': IMG('indian-sagai-engagement.webp'),
  'engagement-and-ring-ceremony': IMG('indian-sagai-engagement.webp'),
  'haldi-decoration': IMG('indian-haldi-marigold.webp'),
  'haldi-mehendi': IMG('indian-haldi-marigold.webp'),
  'haldi-mehndi': IMG('indian-haldi-marigold.webp'),
  'haldi-and-mehndi': IMG('indian-haldi-marigold.webp'),
  'venue-decoration': IMG('indian-heritage-courtyard.webp'),
  'social-outdoor-events': IMG('indian-heritage-courtyard.webp'),
  'tent-outdoor': IMG('indian-heritage-courtyard.webp'),
  'tent-outdoor-setup': IMG('indian-heritage-courtyard.webp'),
  'mehendi-decoration': IMG('indian-mehndi-lounge.webp'),
  'lighting-and-sound': IMG('indian-rooftop-cafe.webp'),
  'lighting-sound': IMG('indian-rooftop-cafe.webp'),
  'light-sound': IMG('indian-rooftop-cafe.webp'),
  'light-and-sound': IMG('indian-rooftop-cafe.webp'),
  'lighting-ambiance': IMG('indian-rooftop-cafe.webp'),
  'bride-makeup': IMG('indian-bridal-varmala.webp'),
  'bridal-entry': IMG('indian-wedding-varmala-couple.webp'),
  'bridal-walkway': IMG('indian-entry-gate.webp'),
  'entrance-welcome': IMG('indian-entry-gate.webp'),
  'entrance-welcome-gate': IMG('indian-entry-gate.webp'),
  venues: IMG('indian-heritage-courtyard.webp'),

  // Birthdays & Celebrations
  'birthday-decoration': IMG('indian-birthday-room.webp'),
  'birthday-decorations': IMG('indian-birthday-room.webp'),
  birthday: IMG('indian-birthday-room.webp'),
  'first-birthday': IMG('indian-birthday-room.webp'),
  'balloon-decoration': IMG('indian-birthday-room.webp'),
  'balloon-decor': IMG('indian-birthday-room.webp'),
  balloons: IMG('indian-birthday-room.webp'),
  'kids-theme-party': IMG('indian-birthday-room.webp'),
  'kids-themes': IMG('indian-birthday-room.webp'),
  'theme-parties': IMG('indian-birthday-room.webp'),

  // Anniversaries & Romance
  'anniversary-decoration': IMG('indian-anniversary-room.webp'),
  'anniversary-decor': IMG('indian-anniversary-room.webp'),
  anniversary: IMG('indian-anniversary-room.webp'),
  'silver-anniversary': IMG('indian-sagai-engagement.webp'),
  'romantic-room-decor': IMG('indian-anniversary-room.webp'),
  'candle-light-dinner': IMG('indian-rooftop-cafe.webp'),

  // Baby Showers & New Beginnings
  'baby-shower': IMG('indian-baby-shower.webp'),
  'baby-shower-decoration': IMG('indian-baby-shower.webp'),
  'baby-shower-naming': IMG('indian-baby-shower.webp'),
  'baby-shower-and-naming': IMG('indian-baby-shower.webp'),
  'naming-ceremony': IMG('indian-baby-shower.webp'),
  'welcome-baby-decor': IMG('indian-baby-shower.webp'),

  // Corporate & Conferences
  'corporate-events': IMG('indian-corporate-gala.webp'),
  'corporate-office-events': IMG('indian-corporate-gala.webp'),
  'corporate-and-office-events': IMG('indian-corporate-gala.webp'),
  'corporate-stage-setup': IMG('indian-corporate-gala.webp'),
  'conference-decor': IMG('indian-corporate-gala.webp'),
  'office-party-decor': IMG('indian-corporate-gala.webp'),
  corporate: IMG('indian-corporate-gala.webp'),

  // Home & Festive Celebrations
  'home-decoration': IMG('indian-diwali-rangoli.webp'),
  'festival-decoration': IMG('indian-diwali-rangoli.webp'),
  'home-floral-decor': IMG('indian-diwali-rangoli.webp'),
  'floral-decor': IMG('indian-bridal-varmala.webp'),
  'flower-decor': IMG('indian-haldi-marigold.webp'),
  'flower-decorations': IMG('indian-haldi-marigold.webp'),
  'house-drapes-decoration': IMG('indian-mehndi-lounge.webp'),

  // Photography, Catering & Services
  'photography-setup': IMG('indian-sangeet-couple.webp'),
  'photo-booth-props': IMG('indian-mehndi-lounge.webp'),
  'photo-booth-and-props': IMG('indian-mehndi-lounge.webp'),
  photographer: IMG('indian-sangeet-couple.webp'),
  photography: IMG('indian-sangeet-couple.webp'),
  catering: IMG('indian-banquet-catering.webp'),
  anchor: IMG('indian-corporate-gala.webp'),
  'pandit-ji': IMG('indian-diwali-rangoli.webp'),
  'tattoo-artist': IMG('indian-mehndi-lounge.webp'),
  'cafe-booking': IMG('indian-rooftop-cafe.webp'),
  'return-gifts': IMG('indian-mithai-sweets.webp'),
  'return-gifts-favors': IMG('indian-mithai-sweets.webp'),
  'roka-ceremony': IMG('indian-sagai-engagement.webp'),
  'cakes-desserts': IMG('indian-celebration-cake.webp'),
  'photography-videography': IMG('indian-wedding-varmala-couple.webp'),
  'led-neon-decor': IMG('indian-rooftop-cafe.webp'),
  'catering-food-counters': IMG('indian-banquet-catering.webp'),
};

const CATEGORY_COUNTS: Record<string, number> = {
  'mandap-decoration': 42,
  'stage-decoration': 38,
  'engagement-decor': 27,
  'haldi-decoration': 19,
  'venue-decoration': 33,
  'mehendi-decoration': 22,
  'lighting-and-sound': 18,
  'bride-makeup': 15,
  'birthday-decoration': 48,
  'first-birthday': 29,
  'balloon-decoration': 54,
  'kids-theme-party': 24,
  'anniversary-decoration': 31,
  'silver-anniversary': 14,
  'romantic-room-decor': 26,
  'candle-light-dinner': 21,
  'baby-shower-decoration': 28,
  'naming-ceremony': 16,
  'welcome-baby-decor': 17,
  'corporate-stage-setup': 25,
  'conference-decor': 19,
  'office-party-decor': 23,
  'house-drapes-decoration': 18,
  'home-floral-decor': 22,
  'festival-decoration': 35,
  photographer: 32,
  catering: 29,
  anchor: 12,
  'pandit-ji': 16,
  'tattoo-artist': 9,
  'cafe-booking': 14,
  'return-gifts': 27,
};

export function getCategoryPhoto(slug: string): string {
  if (CATEGORY_PHOTOS[slug]) return CATEGORY_PHOTOS[slug];
  const s = slug.toLowerCase();
  if (s.includes('wedding') || s.includes('mandap'))
    return CATEGORY_PHOTOS['mandap-decoration'];
  if (s.includes('roka')) return CATEGORY_PHOTOS['roka-ceremony'];
  if (s.includes('cake') || s.includes('dessert'))
    return CATEGORY_PHOTOS['cakes-desserts'];
  if (s.includes('gift') || s.includes('favor'))
    return CATEGORY_PHOTOS['return-gifts'];
  if (s.includes('cater') || s.includes('food'))
    return CATEGORY_PHOTOS['catering-food-counters'];
  if (s.includes('stage')) return CATEGORY_PHOTOS['stage-decoration'];
  if (s.includes('engagement') || s.includes('ring'))
    return CATEGORY_PHOTOS['engagement-decor'];
  if (s.includes('haldi') || s.includes('mehendi') || s.includes('mehndi'))
    return CATEGORY_PHOTOS['haldi-decoration'];
  if (s.includes('birthday')) return CATEGORY_PHOTOS['birthday-decoration'];
  if (s.includes('balloon')) return CATEGORY_PHOTOS['balloon-decoration'];
  if (
    s.includes('anniversary') ||
    s.includes('romance') ||
    s.includes('candle')
  )
    return CATEGORY_PHOTOS['anniversary-decoration'];
  if (s.includes('baby') || s.includes('naming'))
    return CATEGORY_PHOTOS['baby-shower'];
  if (
    s.includes('corporate') ||
    s.includes('office') ||
    s.includes('conference')
  )
    return CATEGORY_PHOTOS['corporate-events'];
  if (s.includes('photo') || s.includes('booth') || s.includes('camera'))
    return CATEGORY_PHOTOS['photography-setup'];
  if (s.includes('light') || s.includes('sound') || s.includes('dj'))
    return CATEGORY_PHOTOS['lighting-and-sound'];
  if (s.includes('flower') || s.includes('floral'))
    return CATEGORY_PHOTOS['floral-decor'];
  if (s.includes('venue') || s.includes('outdoor') || s.includes('tent'))
    return CATEGORY_PHOTOS['venue-decoration'];
  if (
    s.includes('home') ||
    s.includes('diwali') ||
    s.includes('pooja') ||
    s.includes('puja') ||
    s.includes('festiv') ||
    s.includes('ganpati')
  )
    return CATEGORY_PHOTOS['home-decoration'];
  if (s.includes('kid')) return CATEGORY_PHOTOS['kids-theme-party'];
  return (
    CATEGORY_PHOTOS['wedding-decorations'] ?? IMG('indian-mandap-hero.webp')
  );
}

export function getCategoryCount(slug: string): number {
  if (CATEGORY_COUNTS[slug]) return CATEGORY_COUNTS[slug];
  const s = slug.toLowerCase();
  if (s.includes('wedding')) return 42;
  if (s.includes('birthday')) return 36;
  if (s.includes('balloon')) return 48;
  if (s.includes('anniversary')) return 28;
  if (s.includes('baby')) return 24;
  if (s.includes('corporate')) return 19;
  if (s.includes('haldi')) return 22;
  if (s.includes('light')) return 16;
  if (s.includes('photo')) return 31;
  return 18;
}

export function useCategoriesPage() {
  const [searchParams] = useSearchParams();
  const activeSlug = searchParams.get('type');

  const query = useQuery({
    queryKey: ['categories'],
    queryFn: () => categoryService.getAll(),
  });

  const categories = query.data?.data ?? [];

  return {
    categories,
    activeSlug,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  };
}
