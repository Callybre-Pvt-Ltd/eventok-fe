import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';

export interface HeroSearchFields {
  category: string;
  location: string;
  date: string;
  guests: string;
}

export const showcaseImages = [
  {
    id: 'main',
    src: '/images/events/indian-mandap-hero.webp',
    alt: 'Indian wedding mandap with marigolds and fairy lights',
    tall: true,
  },
  {
    id: 'catering',
    src: '/images/events/indian-banquet-catering.webp',
    alt: 'Royal Indian wedding catering buffet spread',
    tall: false,
  },
  {
    id: 'venue',
    src: '/images/events/indian-heritage-courtyard.webp',
    alt: 'Indian heritage courtyard celebration venue',
    tall: false,
  },
] as const;

export const quickCategories = [
  { slug: 'wedding', labelKey: 'categoryWedding' },
  { slug: 'birthday', labelKey: 'categoryBirthday' },
  { slug: 'corporate', labelKey: 'categoryCorporate' },
  { slug: 'photography', labelKey: 'categoryPhotography' },
] as const;

export function useEditorialHero() {
  const navigate = useNavigate();
  const [fields, setFields] = useState<HeroSearchFields>({
    category: '',
    location: '',
    date: '',
    guests: '',
  });

  const updateField = (key: keyof HeroSearchFields, value: string) => {
    setFields(prev => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (fields.category) params.set('category', fields.category);
    if (fields.location) params.set('location', fields.location);
    if (fields.date) params.set('date', fields.date);
    if (fields.guests) params.set('guests', fields.guests);
    const qs = params.toString();
    navigate(`${ROUTES.SERVICES}${qs ? `?${qs}` : ''}`);
  };

  const goToCategory = (slug: string) => {
    navigate(`${ROUTES.SERVICES}?type=${slug}`);
  };

  return {
    fields,
    updateField,
    handleSearch,
    goToCategory,
    images: showcaseImages,
    categories: quickCategories,
  };
}
