import styled from 'styled-components';
import type { ThemePalette } from '@/theme';
import { fontSizes, fontWeight, media, radii } from '@/theme';
import { brandColors, brandRgb } from '@/theme/brand';

export const Card = styled.div<{ $palette: ThemePalette }>`
  min-width: 0;
  background: ${({ $palette }) => $palette.surface};
  border: 1px solid ${brandColors.tan};
  border-radius: 1rem;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 22px rgba(${brandRgb.ink}, 0.04);

  ${media.belowSm} {
    padding: 0.875rem;
  }

  [data-theme='dark'] & {
    border-color: var(--color-border);
  }
`;

export const PackageName = styled.h3<{ $palette: ThemePalette }>`
  margin: 0 0 0.5rem;
  color: ${({ $palette }) => $palette.text};
  font-size: ${fontSizes.lg};
`;

export const PriceRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${fontSizes.sm};
  padding: 0.3rem 0;
`;

export const PriceLabel = styled.span<{ $palette: ThemePalette }>`
  color: ${({ $palette }) => $palette.textMuted};
`;

export const PriceValue = styled.span<{ $emphasis?: boolean }>`
  font-weight: ${({ $emphasis }) => ($emphasis ? 800 : 600)};
  color: ${({ $emphasis }) => ($emphasis ? 'var(--color-primary)' : 'inherit')};
`;

export const SavingsBadge = styled.span`
  align-self: flex-start;
  margin: 0.5rem 0 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: ${radii.full};
  background: ${brandColors.accent100};
  color: ${brandColors.accent600};
  font-size: ${fontSizes.xs};
  font-weight: 700;

  [data-theme='dark'] & {
    background: var(--color-accent-soft);
    color: var(--color-accent);
  }
`;

export const VisibilityRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 0.75rem;
  border-top: 1px solid ${brandColors.gray200};

  [data-theme='dark'] & {
    border-top-color: var(--color-border);
  }
`;

export const VisibilityLabel = styled.span<{ $live: boolean }>`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ $live }) =>
    $live ? brandColors.success500 : brandColors.gray600};

  [data-theme='dark'] & {
    color: ${({ $live }) =>
      $live ? brandColors.success500 : 'var(--color-text-secondary)'};
  }
`;

export const CardActions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const Contents = styled.p<{ $palette: ThemePalette }>`
  margin: 0 0 0.5rem;
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textMuted};
`;
