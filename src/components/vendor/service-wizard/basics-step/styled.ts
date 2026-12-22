import styled from 'styled-components';
import { fontSizes, fontWeight } from '@/theme';
import { brandColors } from '@/theme/brand';

export const CharCount = styled.span`
  flex-shrink: 0;
  white-space: nowrap;
  display: block;
  margin-top: 0.35rem;
  font-size: ${fontSizes.xs};
  color: ${brandColors.gray400};
  text-align: right;
  font-variant-numeric: tabular-nums;
`;

export const CategoryOption = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;

  svg {
    flex-shrink: 0;
    color: ${brandColors.pink500};
  }
`;

export const CategoryName = styled.div`
  font-weight: ${fontWeight.regular};
  line-height: 1.3;
`;

export const CategoryBlurb = styled.div`
  font-size: ${fontSizes.xs};
  line-height: 1.3;
  color: var(--color-text-secondary);
  white-space: normal;
`;

export const FieldFooter = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
`;
