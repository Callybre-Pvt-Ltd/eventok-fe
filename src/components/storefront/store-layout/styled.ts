import styled from 'styled-components';
import { media } from '@/theme';

export const Shell = styled.div<{ $hasBottomBar: boolean }>`
  --bottom-bar: ${({ $hasBottomBar }) => ($hasBottomBar ? '4.75rem' : '0px')};
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  width: 100%;
  background: var(--color-bg);
  color: var(--color-text);
  overflow-x: clip;

  ${media.lg} {
    --bottom-bar: 0px;
  }
`;

export const Main = styled.main`
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
`;
