import { useCallback, useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { catalogService } from '@/services';
import type { HeroSlide } from '@/types/catalog';

const ROTATE_MS = 7000;
const OTHER_PHOTOS_MS = 4000;

export function useHeroCarousel() {
  const { data } = useQuery({
    queryKey: ['storefront', 'hero'],
    queryFn: async () => (await catalogService.getHeroSlides()).data ?? [],
  });
  const slides: HeroSlide[] = data ?? [];
  const [index, setIndex] = useState(0);
  // The other slides sit hidden behind the first; their photos wait until the page is ready.
  const [showsAll, setShowsAll] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setShowsAll(true), OTHER_PHOTOS_MS);
    return () => window.clearTimeout(id);
  }, []);

  const next = useCallback(() => {
    setIndex(prev => (slides.length ? (prev + 1) % slides.length : 0));
  }, [slides.length]);

  const prev = useCallback(() => {
    setIndex(current =>
      slides.length ? (current - 1 + slides.length) % slides.length : 0,
    );
  }, [slides.length]);

  const goTo = useCallback((targetIndex: number) => {
    setIndex(targetIndex);
  }, []);

  useEffect(() => {
    const prefersStill = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (slides.length < 2 || prefersStill) return;
    const id = window.setInterval(() => {
      setIndex(prev => (prev + 1) % slides.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [index, slides.length]);

  return {
    slides,
    index,
    hasPhoto: (position: number) => showsAll || position === index,
    setIndex: goTo,
    next,
    prev,
  };
}
