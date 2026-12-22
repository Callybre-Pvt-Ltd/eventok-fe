import styled from 'styled-components';
import { fontFamily, fontSizes, media } from '@/theme';

export const Panel = styled.div`
  display: grid;
  gap: 1.5rem;
`;

export const Group = styled.section`
  display: grid;
  gap: 0.75rem;
  min-width: 0;

  & + & {
    padding-top: 1.5rem;
    border-top: 1px solid var(--color-border);
  }
`;

export const GroupTitle = styled.h3`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const RangeLabels = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${fontSizes.caption};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--color-text-secondary);
`;

export const CategoryList = styled.ul`
  display: grid;
  gap: 0.125rem;
  margin: 0;
  padding: 0;
  list-style: none;

  ${media.lg} {
    max-height: 22rem;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--color-border-strong) transparent;
  }
`;

export const CategoryRow = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 38px;
  padding-right: 0.5rem;

  .ant-checkbox-wrapper {
    flex: 1;
    min-width: 0;
    font-size: ${fontSizes.sm};
  }
`;

export const CategoryCount = styled.span`
  font-size: ${fontSizes.xs};
  font-variant-numeric: tabular-nums;
  color: var(--color-text-muted);
`;

export const EmptyHint = styled.p`
  margin: 0;
  font-size: ${fontSizes.caption};
  color: var(--color-text-muted);
`;
