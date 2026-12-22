import styled from 'styled-components';
import { fontWeight, media } from '@/theme';

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;

  ${media.md} {
    flex-wrap: nowrap;
  }

  .ant-btn {
    min-height: 40px;
    font-weight: ${fontWeight.body};
  }

  ${media.belowMd} {
    .ant-btn {
      flex: 1 1 auto;
    }
  }
`;
