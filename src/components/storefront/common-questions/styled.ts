import styled from 'styled-components';
import { cardSurface, fontSizes, media } from '@/theme';

export const List = styled.div`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    & > :last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }
`;

export const Item = styled.section`
  ${cardSurface}
  padding: 1rem 1.125rem;

  h2 {
    margin: 0 0 0.375rem;
    font-size: ${fontSizes.md};
    font-weight: 700;
    color: var(--color-text);
  }

  p {
    margin: 0;
    font-size: ${fontSizes.sm};
    line-height: 1.6;
    color: var(--color-text-secondary);
  }
`;
