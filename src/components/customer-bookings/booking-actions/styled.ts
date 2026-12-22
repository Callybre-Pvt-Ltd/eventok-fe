import styled from 'styled-components';
import { fontSizes, fontWeight, media, radii } from '@/theme';

export const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.85rem;

  .ant-btn {
    min-height: 40px;
    font-weight: ${fontWeight.bold};
  }

  ${media.belowSm} {
    & > * {
      flex: 1 1 auto;
    }

    .ant-btn {
      width: 100%;
    }

    & > .ant-btn {
      width: auto;
    }

    & > .ant-btn-primary {
      flex-basis: 100%;
    }
  }
`;

export const DialogCopy = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const DialogNotice = styled.p`
  margin: 0;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text);
`;
