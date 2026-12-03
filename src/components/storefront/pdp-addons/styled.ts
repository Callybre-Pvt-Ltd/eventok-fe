import styled from 'styled-components';
import { brandColors, fontFamily, fontSizes, fontWeight, radii } from '@/theme';

export const Wrap = styled.section`
  margin-top: 1.5rem;
  min-width: 0;
  width: 100%;
  padding: 1.25rem;

  @media (max-width: 575px) {
    padding: 0.875rem;
  }
  border: 1px solid ${brandColors.tan};
  border-radius: ${radii.lg};
  background: ${brandColors.white};

  [data-theme='dark'] & {
    background: var(--color-surface);
    border-color: var(--color-border);
  }
`;

export const Title = styled.h2`
  margin: 0 0 0.25rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xl};
  font-weight: ${fontWeight.bold};
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const Subtitle = styled.p`
  margin: 0 0 1rem;
  font-size: ${fontSizes.sm};
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const List = styled.ul`
  list-style: none;
  display: grid;
  gap: 0.6rem;
`;

export const Row = styled.li<{ $selected?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  padding: 0.75rem 0.9rem;

  @media (max-width: 575px) {
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 0.625rem;
    padding: 0.75rem;
  }
  border: 1.5px solid
    ${({ $selected }) =>
      $selected ? brandColors.pink500 : brandColors.gray200};
  border-radius: ${radii.sm};
  background: ${({ $selected }) =>
    $selected ? brandColors.pink50 : brandColors.cream};
  transition: border-color 0.16s ease, background 0.16s ease;

  [data-theme='dark'] & {
    background: ${({ $selected }) =>
      $selected ? 'rgba(233, 30, 140, 0.14)' : 'var(--color-surface-elevated)'};
    border-color: ${({ $selected }) =>
      $selected ? 'var(--color-primary)' : 'var(--color-border)'};
  }
`;

export const RowToggle = styled.button`
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  flex: 1 1 auto;
  min-width: 0;
  padding: 0;
  border: none;
  background: transparent;
  text-align: left;
  cursor: pointer;
`;

export const CheckBox = styled.span<{ $checked: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.15rem;
  height: 1.15rem;
  margin-top: 0.15rem;
  flex-shrink: 0;
  border-radius: 4px;
  border: 1.5px solid
    ${({ $checked }) => ($checked ? brandColors.pink500 : brandColors.gray400)};
  background: ${({ $checked }) =>
    $checked ? brandColors.pink500 : 'transparent'};
  color: ${brandColors.white};
`;

export const RowMain = styled.div`
  flex: 1 1 11rem;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const Name = styled.span`
  font-size: ${fontSizes.md};
  font-weight: ${fontWeight.medium};
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const Description = styled.span`
  font-size: ${fontSizes.sm};
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const RightControls = styled.div`
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-shrink: 0;
`;

export const Stepper = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid ${brandColors.gray200};
  border-radius: ${radii.full};
  background: ${brandColors.white};
  overflow: hidden;

  [data-theme='dark'] & {
    background: var(--color-surface);
    border-color: var(--color-border);
  }
`;

export const StepBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.65rem;
  height: 1.65rem;
  border: none;
  background: transparent;
  color: var(--color-text);
  font-weight: 700;
  cursor: pointer;

  &:hover {
    color: ${brandColors.pink500};
  }
`;

export const StepCount = styled.span`
  min-width: 1.35rem;
  text-align: center;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: var(--color-text);
`;

export const Price = styled.span`
  font-size: ${fontSizes.md};
  font-weight: ${fontWeight.bold};
  color: ${brandColors.pink500};
  white-space: nowrap;
`;
