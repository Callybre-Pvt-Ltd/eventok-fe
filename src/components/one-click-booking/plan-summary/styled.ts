import styled from 'styled-components';
import { iconButton } from '@/theme';

export const Items = styled.ul`
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const PriceCell = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`;

export const RemoveButton = styled.button`
  ${iconButton}
  width: 2.25rem;
  height: 2.25rem;
`;
