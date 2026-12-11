import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { reviewService } from '@/services';
import { useTheme } from '@/theme';
import { photography } from '@/design-system/tokens/photography';

export type TestimonialFilter = 'all' | 'wedding' | 'corporate' | 'birthday';

const FILTERS: { id: TestimonialFilter; labelKey: string }[] = [
  { id: 'all', labelKey: 'marketplace.testimonialsFilterAll' },
  { id: 'wedding', labelKey: 'marketplace.testimonialsFilterWedding' },
  { id: 'corporate', labelKey: 'marketplace.testimonialsFilterCorporate' },
  { id: 'birthday', labelKey: 'marketplace.testimonialsFilterBirthday' },
];

export function useTestimonialsExperience() {
  const { palette } = useTheme();
  const [filter, setFilter] = useState<TestimonialFilter>('all');

  const reviewsQuery = useQuery({
    queryKey: ['reviews-featured'],
    queryFn: () => reviewService.getFeatured(),
  });

  const reviews = reviewsQuery.data?.data;

  const stories = useMemo(() => {
    const list = reviews ?? [];
    if (filter === 'all') return list;
    return list;
  }, [reviews, filter]);

  const featured = {
    name: 'Anita & Vikram',
    event: 'Mumbai Wedding',
    quote:
      'EventOK turned our dream wedding into reality. Every vendor was exceptional, and the admin team made us feel supported at every step.',
    photo: '/images/events/indian-sangeet-couple.webp',
  };

  const videos = [
    {
      id: 'v1',
      title: "Priya & Rohan's wedding",
      thumb: '/images/events/indian-wedding-varmala-couple.webp',
    },
    {
      id: 'v2',
      title: 'Corporate gala 2025',
      thumb: '/images/events/indian-corporate-gala.webp',
    },
    {
      id: 'v3',
      title: 'Milestone birthday',
      thumb: '/images/events/indian-birthday-room.webp',
    },
  ];

  return {
    palette,
    filter,
    setFilter,
    filters: FILTERS,
    trustScore: '98%',
    avgRating: '4.9',
    featured,
    stories,
    videos,
    reviews,
    gallery: photography.gallery,
  };
}
