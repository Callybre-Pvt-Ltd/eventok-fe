import styled from 'styled-components';
import { Button } from 'antd';
import type { ThemePalette } from '@/theme';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const SelectorWrap = styled.div<{ $palette: ThemePalette }>`
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  min-width: 0;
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
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    padding-bottom: 0.25rem;

    > * {
      flex: 0 0 86%;
      scroll-snap-align: start;
    }

    > :only-child {
      flex-basis: 100%;
    }
  }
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
