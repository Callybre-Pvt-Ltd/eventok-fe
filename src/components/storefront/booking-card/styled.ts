import styled from 'styled-components';
import {
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  secondaryButton,
} from '@/theme';

export const Card = styled.aside`
  ${cardSurface}
  display: grid;
  gap: 0.875rem;
  padding: 1.25rem;

  ${media.lg} {
    position: sticky;
    top: 9.5rem;
  }
`;

export const Label = styled.span`
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const Price = styled.div`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xxl};
  font-weight: 800;
  line-height: 1.2;
  color: var(--color-text);
`;

export const Rows = styled.div`
  display: grid;
  gap: 0.5rem;
  padding: 0.875rem 0;
  border-block: 1px solid var(--color-border);
`;

export const Row = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  font-variant-numeric: tabular-nums;
  color: var(--color-text-secondary);
`;

export const ColourName = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
`;

export const Swatch = styled.i<{ $color: string }>`
  display: inline-block;
  width: 14px;
  height: 14px;
  margin-left: 4px;
  border: 1px solid var(--color-border-strong);
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

export const PrimaryButton = styled.button`
  ${primaryButton}
  width: 100%;
  min-height: 48px;
`;

export const SecondaryButton = styled.button`
  ${secondaryButton}
  width: 100%;
  min-height: 48px;
`;

export const Note = styled.p`
  display: flex;
  gap: 0.5rem;
  margin: 0;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
`;
