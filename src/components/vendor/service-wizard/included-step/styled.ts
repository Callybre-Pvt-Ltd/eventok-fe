import styled from 'styled-components';
import { fontSizes, fontWeight, media, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const IncludedBuilderWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const PresetGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const PresetGroupLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const PresetChipGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

export const PresetChip = styled.button<{ $added?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.38rem 0.7rem;
  border-radius: ${radii.full};
  border: 1px solid
    ${({ $added }) => ($added ? brandColors.pink500 : brandColors.gray200)};
  background: ${({ $added }) =>
    $added ? brandColors.pink50 : brandColors.white};
  color: ${({ $added }) => ($added ? brandColors.pink500 : brandColors.ink900)};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.body};
  cursor: pointer;
  transition: border-color 0.16s ease, background 0.16s ease;

  &:hover {
    border-color: ${brandColors.pink500};
  }

  [data-theme='dark'] & {
    background: ${({ $added }) =>
      $added ? 'var(--color-primary-light)' : 'var(--color-surface-elevated)'};
    border-color: ${({ $added }) =>
      $added ? 'var(--color-primary)' : 'var(--color-border)'};
    color: ${({ $added }) =>
      $added ? 'var(--color-primary)' : 'var(--color-text)'};
  }
`;

export const AddItemForm = styled.div`
  display: grid;
  grid-template-columns:
    minmax(0, 1.8fr) minmax(7rem, 0.9fr) minmax(8.5rem, 1fr)
    auto;
  gap: 0.55rem;
  align-items: center;

  & > * {
    min-width: 0;
  }

  ${media.belowMd} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const StructuredItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const StructuredItemRow = styled.div`
  display: grid;
  grid-template-columns:
    minmax(7.25rem, 8.75rem) minmax(0, 1.5fr) minmax(6rem, 8.5rem)
    auto;
  gap: 0.5rem;
  align-items: center;
  padding: 0.55rem 0.75rem;
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.gray200};
  background: ${brandColors.cream};

  & > * {
    min-width: 0;
  }

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
  }
`;
