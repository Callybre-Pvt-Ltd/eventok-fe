import styled from 'styled-components';
import { Button } from 'antd';
import type { ThemePalette } from '@/theme';
import { fontFamily, fontSizes, media, radii, shadows } from '@/theme';

export const CardFrame = styled.div<{
  $palette: ThemePalette;
  $selected?: boolean;
  $selectable?: boolean;
}>`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.875rem;
  padding: 1.125rem 1.25rem;
  border-radius: ${radii.lg};
  background: ${({ $palette, $selected }) =>
    $selected ? $palette.primaryLight : $palette.surface};
  border: ${({ $palette, $selected }) =>
    $selected
      ? `2px solid ${$palette.primary}`
      : `1px solid ${$palette.border}`};
  box-shadow: ${({ $selected }) => ($selected ? shadows.sm : 'none')};
  cursor: ${({ $selectable }) => ($selectable ? 'pointer' : 'default')};
  transition: border-color 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: ${({ $palette }) => $palette.primary};
  }
`;

export const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const BadgesGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const TypeChip = styled.span<{ $palette: ThemePalette }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: ${radii.full};
  background: ${({ $palette }) => $palette.backgroundAlt};
  color: ${({ $palette }) => $palette.text};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const DefaultBadge = styled.span<{ $palette: ThemePalette }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.6rem;
  border-radius: ${radii.full};
  background: ${({ $palette }) => $palette.primary};
  color: ${({ $palette }) => $palette.textOnPrimary};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;

export const SelectedIndicator = styled.span<{ $palette: ThemePalette }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: ${({ $palette }) => $palette.primary};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;

export const RecipientBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export const RecipientHeader = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.625rem;
  flex-wrap: wrap;
`;

export const RecipientName = styled.span<{ $palette: ThemePalette }>`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: ${({ $palette }) => $palette.text};
`;

export const RecipientPhone = styled.span<{ $palette: ThemePalette }>`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${({ $palette }) => $palette.textSecondary};
`;

export const AddressLine = styled.p<{ $palette: ThemePalette }>`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: ${({ $palette }) => $palette.textSecondary};
  overflow-wrap: anywhere;
`;

export const LandmarkLine = styled.p<{ $palette: ThemePalette }>`
  margin: 0;
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textMuted};
`;

export const ActionRow = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
  padding-top: 0.75rem;
  border-top: 1px dashed ${({ $palette }) => $palette.border};

  ${media.belowSm} {
    gap: 0.5rem;
  }
`;

export const SecondaryActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const ActionBtn = styled(Button)`
  min-height: 38px;
  padding-inline: 0.875rem;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.xs};
  font-weight: 600;
`;

export const SelectAddressBtn = styled(Button)`
  min-height: 40px;
  padding-inline: 1rem;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.sm};
  font-weight: 700;
`;
