import styled from 'styled-components';
import { brandColors } from '@/theme/brand';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const Card = styled.aside`
  display: grid;
  gap: 0.875rem;
  padding: 1.25rem;
  border-radius: ${radii.lg};
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.white};
  align-self: start;

  ${media.lg} {
    position: sticky;
    top: 5.5rem;
  }

  [data-theme='dark'] & {
    background: var(--color-surface);
    border-color: var(--color-border);
  }
`;

export const Label = styled.span`
  font-size: 0.625rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${brandColors.gray400};
`;

export const Price = styled.p`
  font-family: ${fontFamily.display};
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 800;
  color: ${brandColors.pink500};
`;

export const Option = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  width: 100%;
  padding: 0.875rem;
  text-align: left;
  border-radius: ${radii.md};
  border: 1.5px solid
    ${({ $active }) => ($active ? brandColors.pink500 : brandColors.tan)};
  background: ${({ $active }) =>
    $active ? brandColors.pink100 : brandColors.white};
  cursor: pointer;

  [data-theme='dark'] & {
    background: ${({ $active }) =>
      $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
    border-color: ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  }
`;

export const Radio = styled.span<{ $active: boolean }>`
  margin-top: 0.125rem;
  width: 1rem;
  height: 1rem;
  flex: 0 0 auto;
  border-radius: ${radii.full};
  border: 2px solid
    ${({ $active }) => ($active ? brandColors.pink500 : brandColors.gray400)};
  background: ${({ $active }) =>
    $active ? brandColors.pink500 : 'transparent'};
  box-shadow: inset 0 0 0 2px ${brandColors.white};

  [data-theme='dark'] & {
    box-shadow: inset 0 0 0 2px var(--color-surface);
  }
`;

export const OptionText = styled.span`
  display: grid;
  gap: 0.125rem;
`;

export const OptionTitle = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const OptionHint = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 500;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const Callout = styled.div`
  display: grid;
  gap: 0.25rem;
  padding: 0.875rem;
  border-radius: ${radii.md};
  background: ${brandColors.pink50};

  [data-theme='dark'] & {
    background: var(--color-bg-alt);
  }
`;

export const CalloutTitle = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const CalloutText = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 500;
  line-height: 1.6;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.875rem 1rem;
  border: none;
  border-radius: ${radii.full};
  background: ${brandColors.pink500};
  color: ${brandColors.white};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: ${brandColors.pink600};
  }

  [data-theme='dark'] & {
    background: var(--button-primary-gradient);
  }
`;

export const SecondaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  padding: 0.8125rem 1rem;
  border-radius: ${radii.full};
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.white};
  color: ${brandColors.chocolate};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;

  &:hover {
    border-color: ${brandColors.pink500};
    color: ${brandColors.pink500};
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
    color: var(--color-text);

    &:hover {
      border-color: var(--color-primary);
      color: var(--color-primary);
    }
  }
`;

export const WhatsAppButton = styled(SecondaryButton)`
  border-color: ${brandColors.success500};
  color: ${brandColors.success500};

  &:hover {
    border-color: ${brandColors.success500};
    color: ${brandColors.success500};
    background: ${brandColors.success50};
  }

  [data-theme='dark'] & {
    background: transparent;
    border-color: #10b981;
    color: #34d399;

    &:hover {
      background: rgba(16, 185, 129, 0.15);
      border-color: #10b981;
      color: #34d399;
    }
  }
`;

export const TrustRow = styled.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-top: 0.75rem;
  border-top: 1px solid ${brandColors.tan};

  [data-theme='dark'] & {
    border-top-color: var(--color-border);
  }
`;

export const TrustItem = styled.div`
  display: grid;
  gap: 0.25rem;
  justify-items: center;
  text-align: center;
  font-size: 0.6875rem;
  font-weight: 700;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const PartnerNote = styled.p`
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1.6;
  color: ${brandColors.gray400};

  [data-theme='dark'] & {
    color: var(--color-text-muted);
  }
`;

export const SelectionBox = styled.div`
  padding: 0.75rem;
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.gray200};
  background: ${brandColors.cream};
  display: grid;
  gap: 0.45rem;
  font-size: ${fontSizes.xs};

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
  }
`;

export const SelectionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  color: var(--color-text);
`;

export const SwatchGroup = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`;

export const SwatchDot = styled.span<{ $color: string }>`
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 1px solid rgba(15, 23, 42, 0.2);
  display: inline-block;
`;

export const IncludedSummaryBox = styled.div`
  padding: 0.75rem;
  border-radius: ${radii.md};
  border: 1px solid rgba(22, 163, 74, 0.28);
  background: rgba(22, 163, 74, 0.06);
  display: grid;
  gap: 0.35rem;
  font-size: ${fontSizes.xs};
  max-height: 11rem;
  overflow-y: auto;

  [data-theme='dark'] & {
    background: rgba(16, 185, 129, 0.08);
    border-color: rgba(52, 211, 153, 0.3);
  }
`;

export const IncludedSummaryHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  font-weight: 800;
  color: #15803d;

  [data-theme='dark'] & {
    color: #4ade80;
  }
`;

export const UpsellAddonSection = styled.div`
  margin-bottom: 1rem;
  padding: 0.85rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  display: grid;
  gap: 0.55rem;
`;

export const UpsellAddonTitle = styled.div`
  font-size: ${fontSizes.xs};
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-primary);
`;

export const UpsellAddonRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.45rem 0.65rem;
  border-radius: ${radii.sm};
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};
`;

export const UpsellFooterWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const UpsellTotalsText = styled.div`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);

  strong {
    color: var(--color-text);
    font-size: ${fontSizes.sm};
  }
`;
