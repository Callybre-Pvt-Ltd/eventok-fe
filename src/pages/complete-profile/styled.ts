import styled from 'styled-components';
import type { ThemePalette } from '@/theme';
import { fontSizes, radii, spacing } from '@/theme';

export * from '../login/styled';

export const EmailBadgeCard = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding: 0.85rem 1rem;
  border-radius: ${radii.lg};
  border: 1px solid ${({ $palette }) => $palette.border};
  background: ${({ $palette }) => $palette.surface};
  margin-bottom: ${spacing.md};
`;

export const EmailMetaLabel = styled.span<{ $palette: ThemePalette }>`
  display: block;
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textMuted};
  font-weight: 600;
`;

export const EmailValueText = styled.span<{ $palette: ThemePalette }>`
  display: block;
  font-size: ${fontSizes.sm};
  color: ${({ $palette }) => $palette.text};
  font-weight: 700;
`;

export const VerifiedChip = styled.span<{ $palette: ThemePalette }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: ${({ $palette }) => $palette.success};
`;

export const FooterSignOutRow = styled.div`
  margin-top: ${spacing.lg};
  display: flex;
  justify-content: center;
`;
