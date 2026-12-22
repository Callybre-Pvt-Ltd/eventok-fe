import styled from 'styled-components';
import { fontSizes, fontWeight } from '@/theme';

export const PriceInputWrap = styled.div`
  .ant-input-number {
    width: 100%;
  }

  .ant-input-number-input {
    font-size: ${fontSizes.xxl};
    font-weight: ${fontWeight.bold};
    height: 3rem;
  }
`;
