import styled from 'styled-components';
import { brandColors, brandRgb } from '@/theme/brand';
import { fontSizes, radii } from '@/theme';

export const Frame = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  aspect-ratio: 4 / 3;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: filter 0.3s ease;

  [data-theme='light'] & {
    filter: brightness(0.99) contrast(1.03) saturate(1.04);
  }

  [data-theme='dark'] & {
    filter: brightness(0.94) contrast(1.06) saturate(1.02);
  }
`;

export const EmptyFrame = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  min-height: 12rem;
  color: var(--color-text-muted);
  font-size: ${fontSizes.sm};
  font-weight: 650;
  background: var(--color-bg-alt);
`;

export const BadgeRow = styled.div`
  position: absolute;
  left: 0.875rem;
  bottom: 0.875rem;
  display: flex;
  flex-wrap: wrap;
  max-width: calc(100% - 1.75rem);
  gap: 0.5rem;

  @media (max-width: 575px) {
    left: 0.625rem;
    bottom: 0.625rem;
    max-width: calc(100% - 1.25rem);
    gap: 0.375rem;
  }
`;

export const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3125rem 0.6875rem;
  border-radius: ${radii.full};
  background: rgba(${brandRgb.white}, 0.94);
  color: ${brandColors.chocolate};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;

export const VerifiedBadge = styled(Badge)`
  color: ${brandColors.success500};
`;

export const RatingBadge = styled(Badge)`
  position: absolute;
  right: 0.875rem;
  bottom: 0.875rem;
  color: ${brandColors.chocolate};
`;

export const CustomizeButton = styled.button`
  position: absolute;
  top: 0.875rem;
  right: 0.875rem;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;

  @media (max-width: 575px) {
    top: 0.625rem;
    right: 0.625rem;
    padding: 0.375rem 0.625rem;
    font-size: 0.75rem;
  }
  border: none;
  border-radius: ${radii.full};
  background: ${brandColors.pink500};
  color: #ffffff;
  font-size: ${fontSizes.xs};
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
  transition: transform 0.16s ease, background 0.16s ease;

  &:hover {
    background: var(--color-primary-hover);
    transform: translateY(-1px);
  }
`;

export const ActivePreviewBar = styled.div`
  margin-top: 0.75rem;
  padding: 0.65rem 0.85rem;
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.pink100};
  background: ${brandColors.pink50};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: ${fontSizes.xs};

  [data-theme='dark'] & {
    background: rgba(233, 30, 140, 0.14);
    border-color: rgba(233, 30, 140, 0.35);
  }
`;

export const PreviewBarActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
`;

export const MiniBtn = styled.button`
  padding: 0.25rem 0.6rem;
  border-radius: ${radii.full};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: ${fontSizes.xs};
  font-weight: 700;
  cursor: pointer;

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

export const Thumbs = styled.div`
  display: flex;
  gap: 0.625rem;
  margin-top: 0.75rem;
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Thumb = styled.button<{ $active: boolean }>`
  flex-shrink: 0;
  width: 5.5rem;
  height: 4.25rem;

  @media (max-width: 575px) {
    width: 4.5rem;
    height: 3.5rem;
  }
  flex: 0 0 auto;
  padding: 0;
  overflow: hidden;
  border-radius: ${radii.md};
  border: 2px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: var(--color-surface);
  cursor: pointer;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }
`;

export const ThumbImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
`;

export const Chip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.3125rem 0.75rem;
  border-radius: ${radii.full};
  background: ${brandColors.pink100};
  color: ${brandColors.pink500};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;
