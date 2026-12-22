import styled from 'styled-components';
import { fontSizes, media } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 1.25rem;
`;

export const PageSubtitle = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const FilterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;

  ${media.belowMd} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchInputWrap = styled.div`
  flex: 1 1 260px;
  min-width: 0;
  max-width: 380px;

  ${media.belowMd} {
    flex: none;
    width: 100%;
    max-width: 100%;
  }
`;

export const StatusFilterWrap = styled.div`
  width: 240px;
  flex-shrink: 0;

  .ant-select {
    width: 100%;
  }

  ${media.belowMd} {
    width: 100%;
  }
`;
