export const birthdayItems = [
  {
    id: 'b1',
    title: 'Neon Glow Party',
    image: '/images/events/indian-birthday-room.webp',
    size: 'tall' as const,
  },
  {
    id: 'b2',
    title: 'Garden Celebration',
    image: '/images/events/indian-heritage-courtyard.webp',
    size: 'wide' as const,
  },
  {
    id: 'b3',
    title: 'Kids Theme Party',
    image: '/images/events/indian-baby-shower.webp',
    size: 'normal' as const,
  },
  {
    id: 'b4',
    title: 'Elegant Soirée',
    image: '/images/events/indian-rooftop-cafe.webp',
    size: 'normal' as const,
  },
  {
    id: 'b5',
    title: 'Poolside Bash',
    image: '/images/events/indian-mehndi-lounge.webp',
    size: 'tall' as const,
  },
  {
    id: 'b6',
    title: 'Vintage Charm',
    image: '/images/events/indian-celebration-cake.webp',
    size: 'wide' as const,
  },
] as const;

export function useBirthdayInspirations() {
  return { items: birthdayItems };
}
