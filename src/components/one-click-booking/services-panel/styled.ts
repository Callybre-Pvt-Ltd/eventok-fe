import styled from 'styled-components';
import { fontSizes, media } from '@/theme';

export const SearchSlot = styled.div`
  flex: 1 1 15rem;
  min-width: 0;
`;

export const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  ${media.belowSm} {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: 100%;
  }
`;

export const Groups = styled.div`
  display: grid;
  gap: 2rem;
`;

export const ContinueBar = styled.div`
  position: fixed;
  inset: auto 0 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);

  ${media.lg} {
    display: none;
  }
`;
