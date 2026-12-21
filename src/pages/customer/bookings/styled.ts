import styled from 'styled-components';
import { brandColors, fontSizes, fontWeight, media, radii } from '@/theme';
import type { BookingTone } from '@/utils/booking-status';

export * from '@/components/ui/portal-primitives/styled';

const TONE_COLORS: Record<BookingTone, { fg: string; bg: string }> = {
  pending: { fg: brandColors.warning500, bg: brandColors.gray100 },
  positive: { fg: brandColors.success500, bg: brandColors.success50 },
  active: { fg: brandColors.info500, bg: brandColors.info50 },
  negative: { fg: brandColors.danger500, bg: brandColors.gray100 },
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
  white-space: nowrap;

  [data-theme='dark'] & {
    background: ${({ $tone }) =>
      $tone === 'positive'
        ? 'rgba(16, 185, 129, 0.2)'
        : $tone === 'active'
        ? 'rgba(99, 102, 241, 0.2)'
        : $tone === 'negative'
        ? 'rgba(239, 68, 68, 0.2)'
        : 'rgba(245, 158, 11, 0.2)'};
    color: ${({ $tone }) =>
      $tone === 'positive'
        ? '#34d399'
        : $tone === 'active'
        ? '#818cf8'
        : $tone === 'negative'
        ? '#f87171'
        : '#fbbf24'};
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

export const PayRow = styled.div`
  margin-top: 0.75rem;

  ${media.belowSm} {
    width: 100%;
    button {
      width: 100%;
      height: 40px;
      font-size: ${fontSizes.sm};
      font-weight: 700;
    }
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0.5rem 0 0.9rem;
`;

export const SectionHeading = styled.h2`
  margin: 0;
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--color-text);
`;

export const ConsolidatedRef = styled.code`
  padding: 0.15rem 0.55rem;
  border-radius: ${radii.sm};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: ${fontSizes.xs};
  font-weight: 800;
`;

export const SubItemsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
`;

export const SubItemCard = styled.div`
  padding: 0.65rem 0.8rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
`;

export const SubItemRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const ConsolidatedSection = styled.div`
  margin-bottom: 2rem;
`;

export const RefHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.3rem;
`;

export const ModeLabel = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text-secondary);
`;

export const SubItemTitle = styled.strong`
  font-size: 0.9rem;
  color: var(--color-text);
`;

export const SubItemMeta = styled.div`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  margin-top: 0.15rem;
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

export const SpacedVendorCard = styled(VendorCard)`
  margin-top: 0.6rem;
`;

export const TightPayRow = styled(PayRow)`
  margin-top: 0.55rem;

  .ant-btn {
    min-height: 38px;
    padding-inline: 1rem;
    font-weight: 700;
  }
`;

export const FullPayButton = styled(PayRow)`
  .ant-btn {
    min-height: 40px;
    padding-inline: 1.25rem;
    font-weight: 700;
  }
`;

export const StatusTagsCluster = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`;

export const ConfirmedBanner = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
  padding: 1rem 1.25rem;
  border-radius: ${radii.md};
  background: ${brandColors.success50};
  border: 1px solid rgba(22, 163, 74, 0.35);
`;

export const ConfirmedBannerBody = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: #15803d;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

export const ConfirmedBannerTitle = styled.div`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: #14532d;
`;

export const ConfirmedBannerText = styled.p`
  margin: 0.25rem 0 0;
  font-size: ${fontSizes.sm};
  color: #166534;
  line-height: 1.45;
`;
