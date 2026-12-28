import styled from 'styled-components';
import { fontSizes, media } from '@/theme';

export const Row = styled.li`
  display: grid;
  gap: 0.75rem;
  padding: 1rem 0;
  border-top: 1px solid var(--color-border);

  &:first-child {
    padding-top: 0;
    border-top: none;
  }

  &:last-child {
    padding-bottom: 0;
  }

  ${media.md} {
    grid-template-columns: minmax(0, 1fr) auto;
  }
`;

export const Item = styled.div`
  display: flex;
  gap: 0.75rem;
  min-width: 0;
`;

export const ItemText = styled.div`
  min-width: 0;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
  overflow-wrap: anywhere;
`;

export const Status = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.625rem;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);

  ${media.md} {
    justify-content: flex-end;
    align-self: start;
  }
`;
