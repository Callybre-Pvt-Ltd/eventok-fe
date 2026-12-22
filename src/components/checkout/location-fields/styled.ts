import styled from 'styled-components';
import { media } from '@/theme';

export const Grid = styled.div`
  display: grid;
  gap: 1rem;

  ${media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;
