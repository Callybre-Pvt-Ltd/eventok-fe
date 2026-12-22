import styled from 'styled-components';
import { media } from '@/theme';

export const SelectWrap = styled.div`
  width: 13rem;

  .ant-select {
    width: 100%;
  }

  .ant-select-prefix {
    color: var(--color-text-muted);
  }

  ${media.belowSm} {
    width: 100%;
  }
`;

export const ToolbarSearch = styled.div`
  flex: 1;
  min-width: 14rem;
  max-width: 26rem;

  ${media.belowSm} {
    min-width: 0;
    max-width: none;
  }
`;
