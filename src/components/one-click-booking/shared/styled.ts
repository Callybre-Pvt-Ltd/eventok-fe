import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes, media } from '@/theme';

export const TwoColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;
  align-items: start;

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 22rem;
    gap: 1.5rem;
  }
`;

export const Stack = styled.div`
  display: grid;
  gap: 1rem;
  min-width: 0;
`;

export const Panel = styled.section`
  ${cardSurface}
  display: grid;
  gap: 1.125rem;
  min-width: 0;
  padding: 1.25rem;
`;

export const SidePanel = styled.aside`
  ${cardSurface}
  display: grid;
  gap: 1rem;
  padding: 1.25rem;

  ${media.lg} {
    position: sticky;
    top: 9.5rem;
  }
`;

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Muted = styled.span`
  display: block;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);
`;

export const FieldRow = styled.div`
  display: grid;
  gap: 1.125rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const Line = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text);

  > :last-child {
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
`;

export const LineText = styled.div`
  min-width: 0;
  overflow-wrap: anywhere;
`;

export const TotalBlock = styled.div`
  display: grid;
  gap: 0.375rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
`;

export const Total = styled.strong`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xl};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: var(--color-text);
`;

export const Actions = styled.div`
  display: grid;
  gap: 0.625rem;
`;
