import styled from 'styled-components';
import { fontSizes, fontWeight, media } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const ProfileStack = styled.div`
  display: grid;
  gap: 1.25rem;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
  font-weight: ${fontWeight.medium};
  color: var(--color-text);
`;

export const SectionLead = styled.p`
  margin: 0.25rem 0 1.25rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const Fields = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  column-gap: 1rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ant-input-number {
    width: 100%;
  }
`;

export const WideField = styled.div`
  ${media.md} {
    grid-column: 1 / -1;
  }
`;

export const SaveRow = styled.div`
  display: flex;
  justify-content: flex-end;

  ${media.belowSm} {
    .ant-btn {
      width: 100%;
    }
  }
`;
