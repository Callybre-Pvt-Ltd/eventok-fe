/**
 * EventOK brand palette — crisp editorial white canvas, obsidian chrome & vibrant EventDhara magenta.
 * - Primary Action: Vibrant Magenta Pink (#E11D62 / hover #BE185D)
 * - Header / Footer Surface: Obsidian Dark (#09090B / #111116)
 * - Canvas: Crisp Pure White (#FFFFFF) & Light Neutral (#F8FAFC)
 * - Text: High contrast Ink (#111827) & Muted Slate (#6B7280)
 * - Borders: Crisp Hairline (#E5E7EB)
 */
export const brandColors = {
  white: '#FFFFFF',
  ivory: '#FFFFFF',
  cream: '#F8FAFC',
  tan: '#E5E7EB',
  sand: '#D1D5DB',
  taupe: '#6B7280',
  gold: '#F59E0B',
  brown: '#BE185D',
  chocolate: '#111827',
  offWhite: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray400: '#9CA3AF',
  gray600: '#4B5563',
  black: '#09090B',
  charcoal: '#111827',
  /** Vibrant Orange-Gold highlights */
  orange50: '#FFF7ED',
  orange100: '#FFEDD5',
  orange200: '#FED7AA',
  orange300: '#FDBA74',
  orange400: '#FB923C',
  orange500: '#F97316',
  orange600: '#EA580C',
  orange700: '#C2410C',
  orange800: '#9A3412',
  orange900: '#7C2D12',
  midnight: '#09090B',
  /** Teal / Cyan Accents */
  teal50: '#F0FDFA',
  teal100: '#CCFBF1',
  teal500: '#14B8A6',
  teal700: '#0F766E',
  teal800: '#115E59',
  teal900: '#0369A1',
  /** Warm Amber / Gold for ratings */
  amber50: '#FFFBEB',
  amber100: '#FEF3C7',
  amber500: '#F59E0B',
  amber600: '#D97706',
  amber700: '#B45309',
  /** Primary Magenta-Pink Spectrum */
  pink500: '#E11D62',
  pink600: '#BE185D',
  pink400: '#F472B6',
  pink100: '#FCE7F3',
  pink50: '#FDF2F8',
  /** Indigo-Violet secondary accent (Refer & Earn) */
  accent500: '#6366F1',
  accent600: '#4F46E5',
  accent100: '#EEF2FF',
  /** Ink / Dark Background */
  ink900: '#09090B',
  ink800: '#18181B',
  heroBg: '#09090B',
  /** Semantic */
  success500: '#059669',
  success50: '#ECFDF5',
  warning500: '#F59E0B',
  danger500: '#EF4444',
  info500: '#0284C7',
  info50: '#F0F9FF',
  /** Legacy aliases */
  sage: '#FFFFFF',
  green: '#ECFDF5',
  forest: '#111827',
} as const;

export const brandRgb = {
  white: '255, 255, 255',
  ivory: '255, 255, 255',
  brown: '190, 24, 93',
  chocolate: '17, 24, 39',
  black: '9, 9, 11',
  charcoal: '17, 24, 39',
  pink: '225, 29, 98',
  accent: '99, 102, 241',
  ink: '9, 9, 11',
  sage: '255, 255, 255',
  green: '236, 253, 245',
  forest: '17, 24, 39',
  lavender: '226, 232, 240',
  periwinkle: '99, 102, 241',
  peach: '251, 207, 232',
} as const;

const {
  white,
  cream,
  tan,
  gold,
  brown,
  chocolate,
  gray400,
  black,
  pink100,
  pink50,
  ink900,
} = brandColors;

export const brandScale = {
  50: pink50,
  100: pink100,
  200: tan,
  300: gray400,
  400: brandColors.pink400,
  500: brandColors.pink500,
  600: brandColors.pink600,
  700: chocolate,
  800: ink900,
  900: black,
} as const;

export const brandGradients = {
  primary: 'linear-gradient(90deg, #F97316 0%, #E11D62 100%)',
  hero: 'linear-gradient(115deg, #FFF1F5 0%, #FFF7ED 52%, #FCE7F3 100%)',
  dusk: '#09090B',
  dawn: '#FFFFFF',
  warm: '#FFF7ED',
  celebration: 'linear-gradient(135deg, #F97316 0%, #E11D62 100%)',
  card: 'transparent',
  cardDark: 'transparent',
  photoOverlay:
    'linear-gradient(180deg, rgba(9, 9, 11, 0) 35%, rgba(9, 9, 11, 0.84) 100%)',
  photoOverlayLight: 'rgba(17, 24, 39, 0.25)',
  heroScrim: 'rgba(17, 24, 39, 0.45)',
  heroGlow: 'transparent',
  forestRadial: '#FFFFFF',
  venueBanner: 'linear-gradient(95deg, #321627 0%, #4A1B33 55%, #24101C 100%)',
  referBanner: 'linear-gradient(135deg, #FDF2F8 0%, #EEF2FF 55%, #FCE7F3 100%)',
  accentGlow: 'transparent',
  softAmbientOrbs: 'transparent',
} as const;

export const luxuryColors = {
  ivory: brandColors.ivory,
  cream,
  tan,
  sand: brandColors.sand,
  taupe: brandColors.taupe,
  gold,
  brown,
  chocolate,
  textOnDark: white,
  textMutedOnDark: 'rgba(255, 255, 255, 0.72)',
  glass: '#FFFFFF',
  glassBorder: brandColors.tan,
} as const;
