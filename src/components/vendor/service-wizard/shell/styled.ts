import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  fontWeight,
  media,
  radii,
  shadows,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Shell = styled.div`
  max-width: 68rem;
  margin: 0 auto;
  padding-bottom: 7rem;
`;

export const TopBar = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.5rem;
  padding-bottom: 1.75rem;

  ${media.belowSm} {
    flex-direction: column;
    gap: 1rem;
  }
`;

export const TopBarLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Heading = styled.h1`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.h3};
  font-weight: ${fontWeight.bold};
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Lead = styled.p`
  margin: 0;
  max-width: 38rem;
  font-size: ${fontSizes.md};
  font-weight: ${fontWeight.regular};
  line-height: 1.6;
  color: var(--color-text-secondary);
`;

export const TopBarActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
`;

export const DraftSavedTag = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.7rem;
  border-radius: ${radii.full};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.medium};
  color: ${brandColors.success500};
  background: ${brandColors.success50};
`;

export const StepRail = styled.ol`
  display: flex;
  align-items: center;
  list-style: none;
  margin: 0 0 2rem;
  padding: 0.5rem;
  gap: 0.25rem;
  overflow-x: auto;
  border-radius: ${radii.full};
  background: ${brandColors.gray100};

  [data-theme='dark'] & {
    background: var(--color-surface);
  }

  ${media.belowMd} {
    display: none;
  }
`;

export const StepItem = styled.button<{
  $state: 'done' | 'active' | 'upcoming';
  $clickable: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border: none;
  border-radius: ${radii.full};
  white-space: nowrap;
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  background: ${({ $state }) =>
    $state === 'active' ? brandColors.white : 'transparent'};
  box-shadow: ${({ $state }) => ($state === 'active' ? shadows.sm : 'none')};
  color: ${({ $state }) =>
    $state === 'upcoming' ? brandColors.gray400 : brandColors.chocolate};
  font-size: ${fontSizes.xs};
  font-weight: ${({ $state }) =>
    $state === 'active' ? fontWeight.bold : fontWeight.body};
  letter-spacing: 0.01em;
  transition: background 0.18s ease, color 0.18s ease;

  [data-theme='dark'] & {
    background: ${({ $state }) =>
      $state === 'active' ? 'var(--color-surface-elevated)' : 'transparent'};
    color: ${({ $state }) =>
      $state === 'upcoming' ? 'var(--color-text-muted)' : 'var(--color-text)'};
  }
`;

export const StepDot = styled.span<{ $state: 'done' | 'active' | 'upcoming' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: ${radii.full};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  flex-shrink: 0;
  background: ${({ $state }) =>
    $state === 'upcoming' ? brandColors.sand : brandColors.pink500};
  color: ${({ $state }) =>
    $state === 'upcoming' ? brandColors.gray600 : brandColors.white};
`;

export const MobileStepHeader = styled.div`
  display: none;
  margin-bottom: 1.5rem;

  ${media.belowMd} {
    display: block;
  }
`;

export const MobileStepLabel = styled.p`
  margin: 0 0 0.6rem;
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const MobileProgressTrack = styled.div`
  height: 4px;
  border-radius: ${radii.full};
  background: ${brandColors.gray200};
  overflow: hidden;
`;

export const MobileProgressFill = styled.div<{ $percent: number }>`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  background: ${brandColors.pink500};
  transition: width 0.25s ease;
`;

export const StepBody = styled.section`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  padding: 2rem;
  border-radius: ${radii.lg};
  border: 1px solid ${brandColors.gray200};
  background: var(--color-surface);
  box-shadow: ${shadows.sm};

  [data-theme='dark'] & {
    border-color: var(--color-border);
  }

  ${media.belowSm} {
    padding: 1.25rem;
    gap: 1.5rem;
  }
`;

export const FooterBar = styled.div`
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 1.5rem 0 0;
  padding: 1rem 1.25rem max(1rem, env(safe-area-inset-bottom, 12px));
  border-radius: ${radii.md};
  background: var(--color-surface);
  border: 1px solid ${brandColors.gray200};
  box-shadow: ${shadows.md};
  z-index: 10;

  [data-theme='dark'] & {
    border-color: var(--color-border);
  }

  ${media.belowSm} {
    padding: 0.85rem 1rem max(0.85rem, env(safe-area-inset-bottom, 8px));
    flex-wrap: wrap;
    gap: 0.75rem;

    > .ant-btn:has(+ .ant-btn),
    > .ant-btn + .ant-btn {
      flex: 1 1 100%;
    }

    button {
      min-height: 44px;
    }
  }
`;

export const FooterActions = styled.div`
  display: flex;
  gap: 0.6rem;

  ${media.belowSm} {
    flex: 1;

    button {
      flex: 1;
    }
  }
`;
