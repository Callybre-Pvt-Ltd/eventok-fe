import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const Steps = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 0;

  ${media.md} {
    gap: 1rem;
  }
`;

export const StepButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  height: 100%;
  min-height: 44px;
  padding: 0.5rem 0.625rem;
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  border-radius: ${radii.control};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  color: var(--color-text);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 600;
  text-align: left;
  cursor: pointer;

  &:disabled {
    color: var(--color-text-secondary);
    cursor: default;
  }

  ${media.md} {
    padding: 0.625rem 1rem;
    font-size: ${fontSizes.sm};
  }
`;

export const StepNumber = styled.span<{ $on: boolean }>`
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  flex-shrink: 0;
  border-radius: ${radii.full};
  background: ${({ $on }) =>
    $on ? 'var(--color-primary)' : 'var(--color-bg-alt)'};
  color: ${({ $on }) =>
    $on ? brandColors.white : 'var(--color-text-secondary)'};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;
