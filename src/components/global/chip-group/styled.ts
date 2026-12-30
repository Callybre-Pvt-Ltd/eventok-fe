import styled from 'styled-components';
import { chip } from '@/theme';

export const ChipRow = styled.div<{ $wrap: boolean }>`
  display: flex;
  flex-wrap: ${({ $wrap }) => ($wrap ? 'wrap' : 'nowrap')};
  gap: 0.5rem;
  min-width: 0;
  overflow-x: ${({ $wrap }) => ($wrap ? 'visible' : 'auto')};
  scroll-behavior: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Chip = styled.button<{ $active: boolean }>`
  ${chip}
`;
