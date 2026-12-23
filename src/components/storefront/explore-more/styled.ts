import styled from 'styled-components';
import { pageWidth } from '@/theme';

export const Wrap = styled.div`
  ${pageWidth}
  padding-bottom: 2rem;

  & > :first-child {
    margin-top: 0.5rem;
  }
`;
