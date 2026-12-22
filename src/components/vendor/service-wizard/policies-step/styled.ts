import styled from 'styled-components';
import { fontSizes, fontWeight, radii } from '@/theme';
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

export const WindowOptionBtn = styled.button<{ $selected: boolean }>`
  padding: 0.5rem 0.9rem;
  border-radius: ${radii.sm};
  border: 1px solid
    ${({ $selected }) => ($selected ? brandColors.pink500 : brandColors.sand)};
  background: ${({ $selected }) =>
    $selected ? brandColors.pink50 : brandColors.white};
  color: ${({ $selected }) =>
    $selected ? brandColors.pink600 : brandColors.chocolate};
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.body};
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;

  &:hover {
    border-color: ${brandColors.pink500};
  }

  [data-theme='dark'] & {
    border-color: ${({ $selected }) =>
      $selected ? 'var(--color-primary)' : 'var(--color-border)'};
    background: ${({ $selected }) =>
      $selected
        ? 'var(--color-primary-light)'
        : 'var(--color-surface-elevated)'};
    color: ${({ $selected }) =>
      $selected ? 'var(--color-primary)' : 'var(--color-text)'};
  }
`;
