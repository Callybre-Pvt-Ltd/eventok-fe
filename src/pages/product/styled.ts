import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { brandColors } from '@/theme/brand';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const Page = styled.div`
  max-width: 1360px;
  margin: 0 auto;
  padding: 0.875rem 0.75rem 3rem;

  ${media.sm} {
    padding: 1.25rem 1rem 3rem;
  }

  ${media.belowLg} {
    padding-bottom: 6.5rem;
  }

  ${media.lg} {
    padding: 1.5rem clamp(1.25rem, 2vw, 2rem) 3rem;
  }
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: minmax(0, 1fr);

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr);
    gap: 2.5rem;
  }
`;

export const CategoryBadgeRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
`;

export const CategoryLinkPill = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.7rem;
  border-radius: ${radii.full};
  background: ${brandColors.pink100};
  color: ${brandColors.pink500};
  font-size: ${fontSizes.xs};
  font-weight: 800;
  text-decoration: none;

  &:hover {
    opacity: 0.9;
  }

  [data-theme='dark'] & {
    background: rgba(233, 30, 140, 0.16);
    color: var(--color-primary);
  }
`;

export const Title = styled.h1`
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3.2vw, 2rem);
  font-weight: 800;
  line-height: 1.25;
  color: ${brandColors.chocolate};
  margin-bottom: 1rem;
  overflow-wrap: anywhere;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const DescriptionCard = styled.section`
  margin-top: 1.5rem;
  padding: 1.125rem;
  min-width: 0;
  width: 100%;
  overflow-wrap: anywhere;
  border-radius: ${radii.lg};
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.white};

  ${media.belowSm} {
    padding: 0.875rem;
  }

  [data-theme='dark'] & {
    background: var(--color-surface);
    border-color: var(--color-border);
  }
`;

export const DescriptionTitle = styled.h2`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: ${brandColors.chocolate};
  margin-bottom: 0.5rem;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const DescriptionText = styled.p`
  font-size: ${fontSizes.sm};
  font-weight: 500;
  line-height: 1.7;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const IncludedHighlightWrap = styled.div`
  margin-top: 1rem;
  padding-top: 0.95rem;
  border-top: 1px solid ${brandColors.tan};

  [data-theme='dark'] & {
    border-top-color: var(--color-border);
  }
`;

export const IncludedSectionHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.65rem;
`;

export const IncludedSectionTitle = styled.h3`
  margin: 0;
  font-size: ${fontSizes.sm};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const IncludedFreeTag = styled.span`
  padding: 0.16rem 0.55rem;
  border-radius: ${radii.full};
  background: rgba(22, 163, 74, 0.12);
  color: #15803d;
  font-size: 0.6875rem;
  font-weight: 800;

  [data-theme='dark'] & {
    background: rgba(74, 222, 128, 0.16);
    color: #4ade80;
  }
`;

export const IncludedHighlightGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 14rem), 1fr));
  gap: 0.5rem;
`;

export const IncludedItemMeta = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  flex-shrink: 0;
`;

export const IncludedCategory = styled.span`
  padding: 0.12rem 0.45rem;
  border-radius: ${radii.full};
  background: ${brandColors.pink100};
  color: ${brandColors.pink500};
  font-size: 0.65rem;
  font-weight: 700;

  [data-theme='dark'] & {
    background: rgba(233, 30, 140, 0.16);
    color: var(--color-primary);
  }
`;

export const EmptyInclusionsNote = styled.p`
  margin: 0;
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;

export const IncludedPill = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.7rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  font-size: ${fontSizes.xs};
  font-weight: 600;
  color: var(--color-text);
`;

export const IncludedPillLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
`;

export const IncludedQty = styled.span`
  font-size: 0.6875rem;
  font-weight: 700;
  color: ${brandColors.pink500};
  white-space: nowrap;
`;

export const RelatedSection = styled.section`
  margin-top: 2.5rem;
`;

export const RelatedTitle = styled.h2`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xxl};
  font-weight: 800;
  color: ${brandColors.chocolate};
  margin-bottom: 1rem;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const RelatedRail = styled.div`
  display: flex;
  gap: 1rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const RelatedCard = styled(Link)`
  flex: 0 0 auto;
  width: 11rem;
  display: grid;
  gap: 0.375rem;
  text-decoration: none;
`;

export const RelatedImage = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: ${radii.lg};
`;

export const RelatedLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: ${brandColors.chocolate};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const RelatedPrice = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: ${brandColors.pink500};
`;

export const NotFound = styled.div`
  display: grid;
  gap: 1rem;
  justify-items: center;
  padding: 5rem 1rem;
  text-align: center;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const BackLink = styled(Link)`
  padding: 0.625rem 1.5rem;
  border-radius: ${radii.full};
  background: ${brandColors.pink500};
  color: ${brandColors.white};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  text-decoration: none;
`;

export const Loading = styled.div`
  display: grid;
  gap: 1rem;
  padding: 4rem 1rem;
  justify-items: center;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: ${brandColors.gray400};

  [data-theme='dark'] & {
    color: var(--color-text-muted);
  }
`;

export const MobileStickyBar = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.15rem max(0.75rem, env(safe-area-inset-bottom, 12px));

  ${media.belowSm} {
    gap: 0.75rem;
    padding: 0.625rem 0.875rem max(0.625rem, env(safe-area-inset-bottom, 10px));
  }
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.08);

  ${media.lg} {
    display: none;
  }
`;

export const StickyPriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const StickyPriceLabel = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const StickyPriceAmount = styled.span`
  font-family: ${fontFamily.display};
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--color-primary);
  line-height: 1.2;
`;

export const StickyDeposit = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-muted);
`;

export const StickyBookButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  gap: 0.45rem;
  min-height: 46px;
  padding: 0.75rem 1.5rem;

  ${media.belowSm} {
    min-height: 44px;
    padding: 0.625rem 1.125rem;
  }
  border: none;
  border-radius: ${radii.full};
  background: var(--color-primary);
  color: #ffffff;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(225, 29, 98, 0.25);
  transition: transform 0.15s ease, opacity 0.15s ease;

  &:hover {
    background: var(--color-primary-hover);
  }

  &:active {
    transform: scale(0.97);
  }
`;
