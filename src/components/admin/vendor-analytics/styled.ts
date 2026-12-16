import styled from 'styled-components';
import type { ThemePalette } from '@/theme';
import { fontSizes, media } from '@/theme';

export const ChartCard = styled.div<{ $palette: ThemePalette }>`
  background: ${({ $palette }) => $palette.surface};
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  padding: 1.25rem 1.5rem;
  min-width: 0;

  ${media.belowMd} {
    padding: 1rem;
  }
`;

export const ChartTitle = styled.h3<{ $palette: ThemePalette }>`
  margin: 0 0 0.75rem;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: ${({ $palette }) => $palette.text};
`;

export const ChartBody = styled.div`
  width: 100%;
  height: 240px;
  min-width: 0;
`;

export const KpiRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1rem;
`;

export const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

export const WideChart = styled.div`
  grid-column: 1 / -1;
`;
