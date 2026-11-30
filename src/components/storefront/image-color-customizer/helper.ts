import type {
  ColorSelection,
  ImageCustomizationSelection,
} from '@/types/catalog';

export interface ColorComboPreset {
  id: string;
  name: string;
  colors: string[];
  colorNames: string[];
  tagline: string;
}

export const COLOR_COMBO_PRESETS: ColorComboPreset[] = [
  {
    id: 'golden-white',
    name: 'Golden & White',
    colors: ['#D4AF37', '#FAF7F0'],
    colorNames: ['Metallic Gold', 'Pearl White'],
    tagline: 'Timeless chrome gold paired with crisp ivory highlights',
  },
  {
    id: 'rosegold-blush',
    name: 'Rose Gold & Blush',
    colors: ['#C98A82', '#FCE7EC'],
    colorNames: ['Rose Gold', 'Soft Blush'],
    tagline: 'Romantic pastel warmth for birthdays & engagements',
  },
  {
    id: 'royalblue-silver',
    name: 'Royal Blue & Silver',
    colors: ['#1D4ED8', '#E2E8F0'],
    colorNames: ['Royal Blue', 'Chrome Silver'],
    tagline: 'Cool sapphire contrast with metallic silver shimmer',
  },
  {
    id: 'marigold-crimson',
    name: 'Marigold & Crimson',
    colors: ['#F59E0B', '#B91C1C'],
    colorNames: ['Marigold Yellow', 'Festive Crimson'],
    tagline: 'Vibrant festive palette ideal for Haldi & Roka setups',
  },
  {
    id: 'sage-ivory',
    name: 'Sage & Champagne Ivory',
    colors: ['#6B8E6E', '#F5ECD9'],
    colorNames: ['Sage Green', 'Champagne Ivory'],
    tagline: 'Botanical garden aesthetic for outdoor ceremonies',
  },
  {
    id: 'lavender-pearl',
    name: 'Lavender & Pearl',
    colors: ['#8B5CF6', '#F8F5FF'],
    colorNames: ['Pastel Lavender', 'Pearl White'],
    tagline: 'Dreamy lilac theme for baby showers & cake tables',
  },
];

export const SWATCH_OPTIONS: { name: string; hex: string }[] = [
  { name: 'Metallic Gold', hex: '#D4AF37' },
  { name: 'Pearl White', hex: '#FAF7F0' },
  { name: 'Rose Gold', hex: '#C98A82' },
  { name: 'Soft Blush', hex: '#F9B8C6' },
  { name: 'Royal Blue', hex: '#1D4ED8' },
  { name: 'Chrome Silver', hex: '#CBD5E1' },
  { name: 'Marigold Yellow', hex: '#F59E0B' },
  { name: 'Festive Crimson', hex: '#B91C1C' },
  { name: 'Emerald Green', hex: '#059669' },
  { name: 'Pastel Lavender', hex: '#8B5CF6' },
  { name: 'Peach Coral', hex: '#FB7185' },
  { name: 'Midnight Black', hex: '#1E293B' },
];

export const STUDIO_DISCLAIMER =
  'Visual preview only — final colour shades and material availability must be confirmed by the service provider.';

export function findColorName(hex: string): string {
  const normalized = hex.trim().toUpperCase();
  const match = SWATCH_OPTIONS.find(s => s.hex.toUpperCase() === normalized);
  return match ? match.name : normalized;
}

export function encodeCustomizationShareParam(
  selection: Omit<ImageCustomizationSelection, 'previewUrl' | 'disclaimer'>,
): string {
  try {
    const payload = {
      imageId: selection.imageId,
      combinationName: selection.combinationName,
      selections: selection.selections,
    };
    const json = JSON.stringify(payload);
    return btoa(unescape(encodeURIComponent(json)));
  } catch {
    return '';
  }
}

export function decodeCustomizationShareParam(raw: string | null): {
  imageId?: string;
  combinationName: string;
  selections: ColorSelection[];
} | null {
  if (!raw) return null;
  try {
    const json = decodeURIComponent(escape(atob(raw)));
    const parsed = JSON.parse(json) as {
      imageId?: string;
      combinationName?: string;
      selections?: ColorSelection[];
    };
    if (!parsed || !Array.isArray(parsed.selections)) return null;
    return {
      imageId: parsed.imageId,
      combinationName: parsed.combinationName ?? 'Custom Palette',
      selections: parsed.selections,
    };
  } catch {
    return null;
  }
}
