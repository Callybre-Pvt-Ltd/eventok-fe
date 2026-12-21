import styled from 'styled-components';
import { Button } from 'antd';
import type { ThemePalette } from '@/theme';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const SelectorWrap = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  padding: 1rem 1.125rem;
  border-radius: ${radii.lg};
  background: ${({ $palette }) => $palette.background};
  border: 1px solid ${({ $palette }) => $palette.border};
`;

export const SelectorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const TitleGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const SelectorTitle = styled.h3<{ $palette: ThemePalette }>`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: ${({ $palette }) => $palette.text};
`;

export const SelectorSubtitle = styled.p<{ $palette: ThemePalette }>`
  margin: 0;
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textSecondary};
`;

export const AddAddressBtn = styled(Button)`
  min-height: 40px;
  padding-inline: 1rem;
  border-radius: ${radii.md};
  font-weight: 700;
`;

export const CardsGrid = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $compact }) =>
    $compact
      ? 'minmax(0, 1fr)'
      : 'repeat(auto-fill, minmax(min(100%, 275px), 1fr))'};
  gap: 0.875rem;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EmptyBox = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 1rem;
  border-radius: ${radii.md};
  background: ${({ $palette }) => $palette.surface};
  border: 1px dashed ${({ $palette }) => $palette.border};
`;

export const EmptyCopy = styled.p<{ $palette: ThemePalette }>`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: ${({ $palette }) => $palette.textSecondary};
`;

export const ErrorBox = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  padding: 0.85rem 1rem;
  border-radius: ${radii.md};
  background: ${({ $palette }) => $palette.surface};
  border: 1px solid ${({ $palette }) => $palette.error};
  color: ${({ $palette }) => $palette.text};
  font-size: ${fontSizes.sm};
`;
