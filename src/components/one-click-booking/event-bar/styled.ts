import styled from 'styled-components';
import { cardSurface, fontSizes } from '@/theme';

export const Bar = styled.div`
  ${cardSurface}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 0.75rem 1rem;
`;

export const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem 1.25rem;
  min-width: 0;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Fact = styled.li`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);

  svg {
    flex-shrink: 0;
    color: var(--color-primary);
  }
`;
