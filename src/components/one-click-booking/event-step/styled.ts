import styled from 'styled-components';
import { media } from '@/theme';

export const Foot = styled.div`
  display: grid;
  padding-top: 0.25rem;

  ${media.md} {
    justify-content: end;
  }
`;
