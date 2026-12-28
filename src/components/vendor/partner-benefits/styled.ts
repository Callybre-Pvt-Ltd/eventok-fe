import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes, radii } from '@/theme';

export const Card = styled.aside`
  ${cardSurface}
  padding: 1.25rem;
`;

export const Heading = styled.h2`
  margin: 0 0 1rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Benefits = styled.ul`
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Benefit = styled.li`
  display: grid;
  grid-template-columns: 2.25rem minmax(0, 1fr);
  gap: 0.75rem;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: var(--color-text);

  p {
    margin: 0.125rem 0 0;
    color: var(--color-text-secondary);
  }
`;

export const IconWrap = styled.span`
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: ${radii.control};
  background: var(--color-primary-subtle);
  color: var(--color-primary-dark);
`;
