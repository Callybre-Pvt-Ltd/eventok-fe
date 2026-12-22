import styled from 'styled-components';
import { fontSizes } from '@/theme';

export const Items = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Checking = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;
