import styled from 'styled-components';
import { brandColors, fontSizes, radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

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
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-text);
`;

export const ConsolidatedSection = styled.div`
  margin-bottom: 2rem;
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
  border: 1px solid ${brandColors.success500};
`;

export const ConfirmedBannerBody = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  color: ${brandColors.success500};

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

export const ConfirmedBannerTitle = styled.div`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: ${brandColors.ink900};
`;

export const ConfirmedBannerText = styled.p`
  margin: 0.25rem 0 0;
  font-size: ${fontSizes.sm};
  color: ${brandColors.ink800};
  line-height: 1.45;
`;
