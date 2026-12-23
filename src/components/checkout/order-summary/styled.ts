import styled from 'styled-components';
import { cardSurface, fontSizes, media } from '@/theme';

export const Side = styled.aside`
  display: grid;
  gap: 1rem;

  ${media.lg} {
    position: sticky;
    top: 8.5rem;
  }
`;

export const SummaryCard = styled.section`
  ${cardSurface}
  display: grid;
  gap: 1rem;
  padding: 1.25rem;
`;

export const SummaryTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Lines = styled.div`
  display: grid;
  gap: 0.875rem;
`;

export const LineGroup = styled.div`
  display: grid;
  gap: 0.25rem;
`;

export const Line = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
`;

export const Extra = styled.span`
  font-size: ${fontSizes.caption};
  color: var(--color-text-secondary);
`;

export const TotalLine = styled(Line)`
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: ${fontSizes.lg};
  font-weight: 700;
`;

export const Note = styled.p`
  display: flex;
  gap: 0.5rem;
  margin: 0;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
`;
