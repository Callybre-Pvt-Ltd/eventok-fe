import styled from 'styled-components';
import { fontSizes } from '@/theme';

export { ToolbarSearch } from '@/components/global/filter-select/styled';

export const CountText = styled.span`
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const RowActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
`;
