import { brandColors } from './brand';

const { success500, success50, warning500, danger500 } = brandColors;

export const lightPalette = {
  // Vibrant Magenta-Pink primary action (matching EventDhara aesthetic)
  primary: '#E11D62',
  primaryLight: '#FDF2F8',
  primaryDark: '#BE185D',
  accentBlue: '#6366F1',
  accentPink: '#FBCFE8',
  accentOrange: '#F97316',
  accentSoft: '#EEF2FF',
  // Crisp Pure White canvas & Slate neutrals
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  background: '#FFFFFF',
  backgroundAlt: '#F8FAFC',
  backgroundTint: '#FDF2F8',
  ink: '#09090B',
  inkElevated: '#18181B',
  hero: '#FFF7ED',
  onInk: '#FFFFFF',
  onInkMuted: 'rgba(255, 255, 255, 0.78)',
  // High contrast neutral ink
  text: '#111827',
  textSecondary: '#4B5563',
  textMuted: '#6B7280',
  textOnPrimary: '#FFFFFF',
  // Semantics
  success: success500,
  successSoft: success50,
  warning: warning500,
  error: danger500,
  info: '#0284C7',
  infoSoft: '#F0F9FF',
  // Hairline slate borders & soft elevation
  border: '#E5E7EB',
  borderLight: '#F3F4F6',
  overlay: 'rgba(9, 9, 11, 0.6)',
  glass: 'rgba(255, 255, 255, 0.96)',
  shadow: 'rgba(15, 23, 42, 0.06)',
  shadowStrong: 'rgba(15, 23, 42, 0.12)',
  gradientHero:
    'linear-gradient(115deg, #FFF1F5 0%, #FFF7ED 52%, #FCE7F3 100%)',
  gradientPrimary: 'linear-gradient(90deg, #F97316 0%, #E11D62 100%)',
  gradientCard: '#FFFFFF',
} as const;

export const darkPalette = {
  // Vibrant Orange primary action
  primary: '#F97316',
  primaryLight: '#2C150A',
  primaryDark: '#EA580C',
  accentBlue: '#38BDF8',
  accentPink: '#FDBA74',
  accentOrange: '#FB923C',
  accentSoft: '#2C150A',
  // Rich Midnight & Deep Slate surfaces
  surface: '#121A2B',
  surfaceElevated: '#1A253D',
  background: '#090D16',
  backgroundAlt: '#0E1424',
  backgroundTint: '#141C30',
  ink: '#04070E',
  inkElevated: '#121A2B',
  hero: '#0E1424',
  onInk: '#FFFFFF',
  onInkMuted: 'rgba(255, 255, 255, 0.75)',
  // Crisp light text
  text: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#8896AB',
  textOnPrimary: '#FFFFFF',
  // Semantics
  success: '#10B981',
  successSoft: '#064E3B',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#38BDF8',
  infoSoft: '#082F49',
  // Subtle dark borders & depth
  border: '#232F47',
  borderLight: '#162032',
  overlay: 'rgba(4, 7, 14, 0.85)',
  glass: '#121A2B',
  shadow: 'none',
  shadowStrong: 'none',
  // Solid colors only — zero gradients
  gradientHero: '#0E1424',
  gradientPrimary: '#F97316',
  gradientCard: '#121A2B',
} as const;

export type ThemePalette = typeof lightPalette | typeof darkPalette;
