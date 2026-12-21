import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const PaymentRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
`;

export const PaymentLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  flex: 1 1 220px;
`;

export const PaymentIconBox = styled.div<{
  $tone: 'success' | 'warning' | 'info' | 'error';
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: ${radii.lg};
  background: ${({ $tone }) =>
    $tone === 'success'
      ? 'rgba(22, 163, 74, 0.12)'
      : $tone === 'info'
      ? 'rgba(59, 130, 246, 0.12)'
      : $tone === 'error'
      ? 'rgba(220, 38, 38, 0.12)'
      : 'rgba(234, 88, 12, 0.12)'};
  color: ${({ $tone }) =>
    $tone === 'success'
      ? '#16A34A'
      : $tone === 'info'
      ? '#2563EB'
      : $tone === 'error'
      ? '#DC2626'
      : '#EA580C'};
`;

export const PaymentRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
`;

export const BookingRefChip = styled.code`
  padding: 0.15rem 0.5rem;
  border-radius: ${radii.sm};
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;
