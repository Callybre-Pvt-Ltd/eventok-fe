import { useDesignTokens } from '@/design-system';
import { brandGradients } from '@/theme/brand';

export const categories = [
  {
    slug: 'wedding',
    labelKey: 'categoryWedding',
    count: 24,
    photo: '/images/events/indian-mandap-hero.webp',
    gradient: brandGradients.card,
  },
  {
    slug: 'birthday',
    labelKey: 'categoryBirthday',
    count: 18,
    photo: '/images/events/indian-birthday-room.webp',
    gradient: brandGradients.card,
  },
  {
    slug: 'corporate',
    labelKey: 'categoryCorporate',
    count: 12,
    photo: '/images/events/indian-corporate-gala.webp',
    gradient: brandGradients.card,
  },
  {
    slug: 'photography',
    labelKey: 'categoryPhotography',
    count: 31,
    photo: '/images/events/indian-sangeet-couple.webp',
    gradient: brandGradients.card,
  },
  {
    slug: 'catering',
    labelKey: 'categoryCatering',
    count: 15,
    photo: '/images/events/indian-banquet-catering.webp',
    gradient: brandGradients.card,
  },
  {
    slug: 'decoration',
    labelKey: 'categoryDecoration',
    count: 20,
    photo: '/images/events/indian-varmala-stage.webp',
    gradient: brandGradients.card,
  },
] as const;

export function useCategoryDiscovery() {
  const { colors } = useDesignTokens();
  return { colors, categories };
}
