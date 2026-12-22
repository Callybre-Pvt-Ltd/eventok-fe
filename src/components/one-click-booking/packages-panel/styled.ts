import styled from 'styled-components';
import { media } from '@/theme';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;

  ${media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;
