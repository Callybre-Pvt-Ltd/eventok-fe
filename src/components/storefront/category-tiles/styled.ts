import styled, { keyframes } from 'styled-components';
import { iconButton, media } from '@/theme';

const marqueeScroll = keyframes`
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
`;

export const FilterRow = styled.div`
  margin-bottom: 1.25rem;
`;

export const HeadControls = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
`;

export const PauseButton = styled.button`
  ${iconButton}
`;

export const MarqueeViewport = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  padding-block: 0.25rem;

  ${media.md} {
    -webkit-mask-image: linear-gradient(
      to right,
      transparent,
      #000 1.5rem,
      #000 calc(100% - 1.5rem),
      transparent
    );
    mask-image: linear-gradient(
      to right,
      transparent,
      #000 1.5rem,
      #000 calc(100% - 1.5rem),
      transparent
    );
  }

  @media (prefers-reduced-motion: reduce) {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }
`;

export const MarqueeTrack = styled.div<{
  $durationSec: number;
  $paused: boolean;
}>`
  display: flex;
  align-items: stretch;
  gap: 0.75rem;
  width: max-content;
  will-change: transform;
  animation: ${marqueeScroll} ${({ $durationSec }) => $durationSec}s linear
    infinite;
  animation-play-state: ${({ $paused }) => ($paused ? 'paused' : 'running')};

  ${media.md} {
    gap: 1rem;
  }

  ${MarqueeViewport}:hover &,
  ${MarqueeViewport}:focus-within & {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const MarqueeSlot = styled.div`
  flex: 0 0 clamp(10.5rem, 42vw, 13.5rem);
  display: flex;

  & > * {
    width: 100%;
  }
`;
