export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
  xxxl: '5rem',
  section: 'clamp(3rem, 8vw, 7rem)',
} as const;

export const radii = {
  sm: '8px',
  control: '10px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  xxl: '32px',
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(28, 25, 23, 0.04), 0 2px 8px -2px rgba(28, 25, 23, 0.06)',
  md: '0 4px 10px -2px rgba(28, 25, 23, 0.06), 0 12px 24px -4px rgba(28, 25, 23, 0.08)',
  lg: '0 10px 25px -5px rgba(28, 25, 23, 0.1), 0 8px 10px -6px rgba(28, 25, 23, 0.06)',
  xl: '0 20px 40px -10px rgba(28, 25, 23, 0.14)',
  glow: '0 8px 20px -4px rgba(234, 88, 12, 0.35)',
} as const;
