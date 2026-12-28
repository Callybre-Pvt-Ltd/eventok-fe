import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes, radii } from '@/theme';

export const Card = styled.section`
  ${cardSurface}
  padding: 1.25rem;
  container-type: inline-size;
`;

export const Heading = styled.h2`
  margin: 0 0 0.875rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Steps = styled.ol`
  display: grid;
  gap: 0.875rem;
  margin: 0;
  padding: 0;
  list-style: none;

  @container (min-width: 44rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
  }
`;

export const Step = styled.li`
  display: grid;
  grid-template-columns: 1.75rem minmax(0, 1fr);
  gap: 0.75rem;
  font-size: ${fontSizes.sm};
  line-height: 1.45;
  color: var(--color-text);
`;

export const Number = styled.span`
  display: grid;
  place-items: center;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: ${radii.full};
  background: var(--color-primary-subtle);
  color: var(--color-primary-dark);
  font-size: ${fontSizes.caption};
  font-weight: 700;
`;

export const StepText = styled.p`
  margin: 0.1rem 0 0;
  color: var(--color-text-secondary);
`;
