import styled from 'styled-components';
import { brandColors, fontSizes, fontWeight, radii } from '@/theme';
import type { BookingTone } from '@/utils/booking-status';

export * from '@/components/ui/portal-primitives/styled';

const TONE_COLORS: Record<
  BookingTone,
  { fg: string; bg: string; onDark: string }
> = {
  pending: {
    fg: brandColors.warning700,
    bg: brandColors.warning50,
    onDark: brandColors.warning500,
  },
  positive: {
    fg: brandColors.success700,
    bg: brandColors.success50,
    onDark: brandColors.success500,
  },
  active: {
    fg: brandColors.teal900,
    bg: brandColors.info50,
    onDark: brandColors.info500,
  },
  negative: {
    fg: brandColors.danger700,
    bg: brandColors.danger50,
    onDark: brandColors.danger500,
  },
};

export const BookingHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const StatusBadge = styled.span<{ $tone: BookingTone }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.7rem;
  border-radius: ${radii.full};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: ${({ $tone }) => TONE_COLORS[$tone].fg};
  background: ${({ $tone }) => TONE_COLORS[$tone].bg};

  [data-theme='dark'] & {
    color: ${({ $tone }) => TONE_COLORS[$tone].onDark};
    background: color-mix(
      in srgb,
      ${({ $tone }) => TONE_COLORS[$tone].onDark} 20%,
      transparent
    );
  }
`;

export const StatusNote = styled.p`
  margin: 0.4rem 0 0;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const VendorCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  margin-top: 0.75rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
`;

export const VendorLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const VendorName = styled.span`
  font-size: ${fontSizes.md};
  font-weight: ${fontWeight.body};
  color: var(--color-text);
`;

export const VendorPhone = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;
  padding: 0.25rem 0;

  &:hover {
    text-decoration: underline;
  }
`;

export const AddressSnapshotBox = styled.div`
  margin-top: 0.6rem;
  padding: 0.65rem 0.85rem;
  border-radius: ${radii.sm};
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  line-height: 1.5;

  strong {
    color: var(--color-text);
  }
`;

export const PricingMetaBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.25rem;
  margin-top: 0.6rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);

  strong {
    color: var(--color-text);
  }
`;

export const StatusTagsCluster = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`;
