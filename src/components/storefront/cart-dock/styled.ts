import styled, { css, keyframes } from 'styled-components';
import {
  fontFamily,
  fontSizes,
  iconButton,
  media,
  radii,
  shadows,
} from '@/theme';
import { brandColors } from '@/theme/brand';

const arrive = keyframes`
  0% {
    transform: translateY(1rem) scale(0.92);
    opacity: 0.4;
  }
  60% {
    transform: translateY(-0.25rem) scale(1.03);
    opacity: 1;
  }
  100% {
    transform: none;
  }
`;

export const Dock = styled.button<{ $confirming: boolean }>`
  position: fixed;
  right: 1rem;
  bottom: calc(1rem + var(--bottom-bar, 0px) + env(safe-area-inset-bottom));
  z-index: 45;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: min(20rem, calc(100vw - 2rem));
  padding: 0.625rem 1.125rem 0.625rem 0.75rem;
  border: 0;
  border-radius: ${radii.full};
  background: ${({ $confirming }) =>
    $confirming ? brandColors.success500 : 'var(--color-text)'};
  color: ${brandColors.white};
  text-align: left;
  box-shadow: ${shadows.lg};
  cursor: pointer;
  transition: background-color 0.25s ease, transform 0.15s ease;

  ${({ $confirming }) =>
    $confirming &&
    css`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${arrive} 0.45s ease-out;
      }
    `}

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.98);
  }

  ${media.lg} {
    right: 1.75rem;
    bottom: 1.75rem;
  }
`;

export const IconWrap = styled.span`
  position: relative;
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.16);
`;

export const Count = styled.span`
  position: absolute;
  top: -0.25rem;
  right: -0.25rem;
  display: grid;
  place-items: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.25rem;
  border-radius: ${radii.full};
  background: var(--color-primary);
  color: ${brandColors.white};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  line-height: 1;
`;

export const Text = styled.span`
  display: grid;
  min-width: 0;
`;

export const Label = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  line-height: 1.3;
`;

export const Detail = styled.span`
  overflow: hidden;
  font-size: ${fontSizes.caption};
  line-height: 1.35;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0.86;
`;

export const Notice = styled.div`
  position: fixed;
  right: 1rem;
  bottom: calc(5.5rem + var(--bottom-bar, 0px) + env(safe-area-inset-bottom));
  z-index: 46;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: min(24rem, calc(100vw - 2rem));
  padding: 0.75rem 0.5rem 0.75rem 1rem;
  border: 1px solid var(--color-border-strong);
  border-radius: ${radii.control};
  background: var(--color-surface);
  color: var(--color-text);
  font-size: ${fontSizes.sm};
  line-height: 1.45;
  box-shadow: ${shadows.lg};

  ${media.lg} {
    right: 1.75rem;
    bottom: 6.25rem;
  }
`;

export const Dismiss = styled.button`
  ${iconButton}
  border-color: transparent;
`;
