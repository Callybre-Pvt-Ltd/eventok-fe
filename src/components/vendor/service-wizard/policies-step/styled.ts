import styled from 'styled-components';
import { chip, fontSizes, fontWeight } from '@/theme';
import { brandColors } from '@/theme/brand';

export const PolicySection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
`;

export const PolicySubhead = styled.h3`
  margin: 0;
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const PolicyWindowSelector = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
`;

export const WindowOptionBtn = styled.button<{ $active: boolean }>`
  ${chip}
`;
