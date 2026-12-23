import styled from 'styled-components';
import { ItemMeta } from '@/components/ui/portal-primitives/styled';
import { brandColors, fontSizes, media, radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const PaymentRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const PaymentLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.85rem;
  min-width: 0;
  flex: 1 1 auto;
`;

const PAYMENT_TONES = {
  success: brandColors.success500,
  info: brandColors.info500,
  error: brandColors.danger500,
  warning: brandColors.orange600,
} as const;

export const PaymentIconBox = styled.div<{
  $tone: keyof typeof PAYMENT_TONES;
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;

  ${media.belowSm} {
    display: none;
  }

  border-radius: ${radii.lg};
  background: color-mix(
    in srgb,
    ${({ $tone }) => PAYMENT_TONES[$tone]} 12%,
    transparent
  );
  color: ${({ $tone }) => PAYMENT_TONES[$tone]};
`;

export const PaymentMeta = styled(ItemMeta)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
`;

export const PaymentAmount = styled.strong`
  font-size: ${fontSizes.md};
  color: var(--color-text);
`;

export const PaymentRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  gap: 0.25rem;
`;

export const BookingRefChip = styled.code`
  white-space: nowrap;
  padding: 0.15rem 0.5rem;
  border-radius: ${radii.sm};
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;
