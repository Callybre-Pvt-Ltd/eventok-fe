import styled from 'styled-components';
import { fontSizes, fontWeight, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const PricePanel = styled.div`
  padding: 1.25rem;
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.gray200};
  background: ${brandColors.cream};

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
  }
`;

export const PriceRow = styled.div<{ $final?: boolean }>`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0;
  font-size: ${({ $final }) => ($final ? fontSizes.lg : fontSizes.sm)};
  font-weight: ${({ $final }) =>
    $final ? fontWeight.bold : fontWeight.regular};
  border-top: ${({ $final }) =>
    $final ? `1px solid ${brandColors.gray200}` : 'none'};
  margin-top: ${({ $final }) => ($final ? '0.5rem' : '0')};
  padding-top: ${({ $final }) => ($final ? '0.75rem' : '0.5rem')};

  [data-theme='dark'] & {
    border-top-color: var(--color-border);
  }
`;

export const PriceRowLabel = styled.span`
  color: var(--color-text-secondary);
`;

export const PriceRowValue = styled.span<{ $accent?: boolean }>`
  font-variant-numeric: tabular-nums;
  color: ${({ $accent }) => ($accent ? brandColors.pink500 : 'inherit')};
`;

export const EstimateNote = styled.p`
  margin: 0.75rem 0 0;
  font-size: ${fontSizes.xs};
  line-height: 1.5;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;
