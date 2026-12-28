import styled from 'styled-components';
import { CategoryGrid } from '@/components/storefront/category-card/styled';
import { fontFamily, fontSizes, media } from '@/theme';

export const Wrap = styled.section`
  margin-top: 1.75rem;
`;

export const Heading = styled.h2`
  margin: 0 0 0.75rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const Grid = styled(CategoryGrid)`
  ${media.md} {
    --cards: 3;
  }

  ${media.lg} {
    --cards: 6;
  }
`;
