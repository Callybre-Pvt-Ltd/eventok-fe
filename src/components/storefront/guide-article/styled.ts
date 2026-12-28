import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes, media } from '@/theme';

export const Wrap = styled.section`
  margin-top: 1.75rem;
`;

export const Intro = styled.p`
  max-width: 48rem;
  margin: 0 0 1.25rem;
  font-size: ${fontSizes.md};
  line-height: 1.65;
  color: var(--color-text-secondary);
`;

export const Columns = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }
`;

export const Column = styled.div`
  ${cardSurface}
  padding: 1.25rem;
`;

export const Heading = styled.h3`
  margin: 0 0 0.875rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Checks = styled.ul`
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text);

  li {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    gap: 0.625rem;
  }

  svg {
    margin-top: 0.15rem;
    color: var(--color-primary);
  }
`;

export const Questions = styled.div`
  display: grid;
  gap: 1rem;
`;

export const Question = styled.h4`
  margin: 0 0 0.25rem;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const Answer = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.6;
  color: var(--color-text-secondary);
`;
