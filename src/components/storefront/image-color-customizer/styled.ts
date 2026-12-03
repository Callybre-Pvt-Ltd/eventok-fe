import styled from 'styled-components';
import { brandColors } from '@/theme/brand';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const StudioGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.25rem;

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    gap: 1.5rem;
  }
`;

export const StageCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const CanvasStage = styled.div<{ $pinning?: boolean }>`
  position: relative;
  border-radius: ${radii.lg};
  overflow: hidden;
  border: 1px solid var(--color-border);
  background: #0f172a;
  aspect-ratio: 4 / 3;
  cursor: ${({ $pinning }) => ($pinning ? 'crosshair' : 'default')};
  user-select: none;

  canvas,
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
`;

export const OriginalOverlay = styled.div<{ $splitPercent: number }>`
  position: absolute;
  inset: 0;
  clip-path: ${({ $splitPercent }) =>
    `inset(0 ${Math.max(0, 100 - $splitPercent)}% 0 0)`};
  pointer-events: none;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

export const SplitDivider = styled.div<{ $splitPercent: number }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: ${({ $splitPercent }) => `${$splitPercent}%`};
  width: 2px;
  background: #ffffff;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.45);
  pointer-events: none;

  &::after {
    content: 'Before | After';
    position: absolute;
    top: 0.65rem;
    left: 50%;
    transform: translateX(-50%);
    padding: 0.15rem 0.5rem;
    border-radius: ${radii.full};
    background: rgba(15, 23, 42, 0.84);
    color: #ffffff;
    font-size: 0.65rem;
    font-weight: 700;
    white-space: nowrap;
  }
`;

export const PinMarker = styled.span`
  position: absolute;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid #ffffff;
  background: ${brandColors.pink500};
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.45);
  transform: translate(-50%, -50%);
  pointer-events: none;
`;

export const StageBadges = styled.div`
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
`;

export const ModePill = styled.span<{ $ai?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.6rem;
  border-radius: ${radii.full};
  background: ${({ $ai }) =>
    $ai ? 'rgba(139, 92, 246, 0.92)' : 'rgba(15, 23, 42, 0.82)'};
  color: #ffffff;
  font-size: 0.6875rem;
  font-weight: 700;
`;

export const StageToolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const ToolbarGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`;

export const ControlColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
`;

export const SectionBox = styled.div`
  padding: 0.85rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
`;

export const SectionLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-secondary);
`;

export const ComboGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
`;

export const ComboCard = styled.button<{ $active: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 0.55rem 0.65rem;
  border-radius: ${radii.sm};
  border: 1.5px solid
    ${({ $active }) => ($active ? brandColors.pink500 : 'var(--color-border)')};
  background: ${({ $active }) =>
    $active ? brandColors.pink50 : 'var(--color-bg-alt)'};
  text-align: left;
  cursor: pointer;

  [data-theme='dark'] & {
    background: ${({ $active }) =>
      $active ? 'rgba(233, 30, 140, 0.16)' : 'var(--color-surface-elevated)'};
    border-color: ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  }
`;

export const ComboTitle = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: var(--color-text);
`;

export const SwatchPair = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
`;

export const ColorDot = styled.span<{ $color: string; $size?: number }>`
  width: ${({ $size }) => `${$size ?? 14}px`};
  height: ${({ $size }) => `${$size ?? 14}px`};
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 1px solid rgba(15, 23, 42, 0.22);
  display: inline-block;
`;

export const SwatchPalette = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const SwatchButton = styled.button<{ $color: string; $active: boolean }>`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 50%;
  border: 2px solid
    ${({ $active }) =>
      $active ? brandColors.pink500 : 'rgba(15, 23, 42, 0.18)'};
  background: ${({ $color }) => $color};
  cursor: pointer;
  transform: ${({ $active }) => ($active ? 'scale(1.12)' : 'none')};
  transition: transform 0.14s ease, border-color 0.14s ease;
`;

export const ChipRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const ObjectChip = styled.button<{ $active: boolean }>`
  padding: 0.32rem 0.7rem;
  border-radius: ${radii.full};
  border: 1px solid
    ${({ $active }) => ($active ? brandColors.pink500 : 'var(--color-border)')};
  background: ${({ $active }) =>
    $active ? brandColors.pink500 : 'var(--color-bg-alt)'};
  color: ${({ $active }) => ($active ? '#ffffff' : 'var(--color-text)')};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  cursor: pointer;
`;

export const DisclaimerBanner = styled.div`
  padding: 0.65rem 0.85rem;
  border-radius: ${radii.sm};
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.35);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.xs};
  line-height: 1.5;
  color: var(--color-text);
`;
