import styled from 'styled-components';
import { pageWidth } from '@/theme';

export const PageWrap = styled.div`
  width: 100%;
  background: var(--color-bg);
  color: var(--color-text);
  overflow-x: clip;
  position: relative;
`;

export const HomeSuggestions = styled.div`
  ${pageWidth}

  & > section {
    margin-block: 0 1.5rem;
  }
`;
