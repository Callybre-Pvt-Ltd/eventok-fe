import styled from 'styled-components';
import { radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const PayoutRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const PayoutSummary = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const PayoutIcon = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${radii.md};
  background: var(--color-primary-light);
  color: var(--color-primary);
`;
