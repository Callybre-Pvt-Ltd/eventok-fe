import styled from 'styled-components';
import { fontSizes, media } from '@/theme';

export const Group = styled.section`
  display: grid;
  gap: 0.875rem;
  min-width: 0;
`;

export const Heading = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 1rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const More = styled.div`
  display: grid;
  justify-content: center;
`;
