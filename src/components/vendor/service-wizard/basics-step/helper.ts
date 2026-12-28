import {
  Baby,
  Building2,
  Cake,
  Camera,
  Clapperboard,
  DoorOpen,
  Flower,
  Flower2,
  Gem,
  Gift,
  Heart,
  Home,
  Layers,
  Lightbulb,
  Palette,
  PartyPopper,
  Sparkles,
  Tent,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import type { Category } from '@/types';

const ICONS: Record<string, LucideIcon> = {
  Baby,
  Building2,
  Cake,
  Camera,
  Clapperboard,
  DoorOpen,
  Flower,
  Flower2,
  Gem,
  Gift,
  Heart,
  Home,
  Lightbulb,
  Palette,
  PartyPopper,
  Sparkles,
  Tent,
  UtensilsCrossed,
};

export const toCategoryOptions = (categories: Category[]) =>
  categories.map(category => ({
    value: category.id,
    label: category.name,
    blurb: category.description,
    Icon: ICONS[category.icon] ?? Layers,
  }));
