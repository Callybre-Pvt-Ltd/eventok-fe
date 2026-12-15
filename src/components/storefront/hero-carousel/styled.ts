import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, media, radii } from '@/theme';

export const HeroSection = styled.section`
  width: 100%;
  background: var(--color-bg);
  padding: 0.75rem 0.75rem 0.5rem;

  ${media.sm} {
    padding: 1rem clamp(1rem, 3vw, 2.5rem) 0.5rem;
  }

  ${media.lg} {
    padding: 1.25rem clamp(1.25rem, 3vw, 2.5rem) 0.5rem;
  }
`;

export const HeroBento = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 1fr);
  align-items: stretch;

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.78fr) minmax(0, 1fr);
    gap: 1.125rem;
  }
`;

export const HeroWrap = styled.div`
  position: relative;
  width: 100%;
  min-height: 325px;
  border-radius: 20px;
  border: 1px solid #e8e1d5;
  overflow: hidden;
  background: linear-gradient(115deg, #fffdf9 0%, #fff7ed 55%, #ffedd5 100%);
  box-shadow: 0 8px 24px -8px rgba(28, 25, 23, 0.08);
  display: flex;
  align-items: center;

  ${media.sm} {
    min-height: 340px;
  }

  ${media.lg} {
    min-height: 384px;
  }
`;

export const Slide = styled.div<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  pointer-events: ${({ $active }) => ($active ? 'auto' : 'none')};
  transition: opacity 0.45s ease-in-out;
  display: flex;
  align-items: center;
  z-index: ${({ $active }) => ($active ? 1 : 0)};
`;

export const SlideImage = styled.img<{ $position?: string }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ $position }) => $position ?? 'right center'};
  transition: opacity 0.45s ease;
`;

export const Scrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    90deg,
    rgba(255, 253, 249, 0.96) 0%,
    rgba(255, 247, 237, 0.92) 55%,
    rgba(255, 247, 237, 0.45) 100%
  );

  ${media.md} {
    background: linear-gradient(
      92deg,
      #fffdf9 0%,
      #fff7ed 34%,
      rgba(255, 247, 237, 0.9) 52%,
      rgba(255, 247, 237, 0.2) 76%,
      rgba(255, 247, 237, 0.04) 100%
    );
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 1.35rem clamp(1.1rem, 3.5vw, 2.75rem) 2.85rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.35rem;

  ${media.sm} {
    padding: 1.5rem clamp(1.25rem, 3.5vw, 2.75rem) 2.5rem;
  }
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.2rem 0.65rem;
  margin-bottom: 0.25rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #fed7aa;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #c2410c;
`;

export const Title = styled.h1`
  max-width: 28rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.45rem, 2.7vw, 2.15rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: #1c1917;
`;

export const Accent = styled.span`
  display: block;
  color: #ea580c;
  font-family: ${fontFamily.display};
  font-size: clamp(1.65rem, 3.3vw, 2.6rem);
  font-weight: 900;
  line-height: 1.08;
`;

export const Subtitle = styled.p`
  margin-top: 0.35rem;
  max-width: 24rem;
  font-size: clamp(0.84rem, 1.25vw, 0.98rem);
  line-height: 1.5;
  color: #57534e;
  font-weight: 600;
`;

export const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1rem;
`;

export const PrimaryCta = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.675rem 1.45rem;
  border-radius: ${radii.full};
  background: linear-gradient(90deg, #f97316 0%, #ea580c 100%);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 8px 20px -4px rgba(234, 88, 12, 0.35);
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.05);
    color: #ffffff;
  }

  &:active {
    transform: translateY(0);
  }
`;

export const Dots = styled.div`
  position: absolute;
  left: 50%;
  bottom: 0.875rem;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 0.4rem;
  z-index: 25;
`;

export const Dot = styled.button<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? '1.5rem' : '0.45rem')};
  height: 0.45rem;
  padding: 0;
  border: none;
  border-radius: ${radii.full};
  background: ${({ $active }) =>
    $active ? '#ea580c' : 'rgba(28, 25, 23, 0.22)'};
  cursor: pointer;
  transition: all 0.25s ease;
`;

export const Arrows = styled.div`
  position: absolute;
  right: 1rem;
  bottom: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  z-index: 25;

  ${media.belowSm} {
    display: none;
  }
`;

export const Arrow = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.15rem;
  height: 2.15rem;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.94);
  border: 1px solid #fed7aa;
  color: #ea580c;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(28, 25, 23, 0.08);
  transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease,
    transform 0.15s ease;

  &:hover {
    background: #ea580c;
    border-color: #ea580c;
    color: #ffffff;
    transform: scale(1.06);
  }
`;

export const PromoStack = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr) minmax(0, 1fr);
  }
`;

export const OfferCard = styled(Link)`
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 1.125rem;
  border-radius: 18px;
  border: 1px solid #fed7aa;
  background: linear-gradient(135deg, #fffdf9 0%, #fff7ed 100%);
  text-align: center;
  text-decoration: none;
  box-shadow: 0 4px 16px -4px rgba(234, 88, 12, 0.08);
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #ea580c;
  }
`;

export const OfferChip = styled.span`
  padding: 0.22rem 0.85rem;
  border-radius: ${radii.full};
  background: #ffffff;
  border: 1px solid #fed7aa;
  color: #c2410c;
  font-size: 0.72rem;
  font-weight: 800;
`;

export const OfferRibbon = styled.div`
  width: 100%;
  max-width: 19rem;
  padding: 0.55rem 0.9rem;
  border-radius: 12px;
  background: linear-gradient(90deg, #c2410c 0%, #ea580c 100%);
  border: 2px solid #f59e0b;
  color: #ffffff;
  box-shadow: 0 6px 16px -4px rgba(194, 65, 12, 0.28);
`;

export const OfferHeadline = styled.div`
  font-family: ${fontFamily.display};
  font-size: clamp(1.15rem, 2vw, 1.4rem);
  font-weight: 900;
  line-height: 1.15;
  color: #fef08a;
`;

export const OfferSub = styled.div`
  font-size: 0.75rem;
  font-weight: 700;
  color: #ffffff;
  margin-top: 0.1rem;
`;

export const OfferCtaPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.42rem 1.05rem;
  border-radius: ${radii.full};
  background: linear-gradient(90deg, #f97316 0%, #ea580c 100%);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 800;
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.28);
`;

export const QuickPlannerCard = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.65rem;
  padding: 1rem;
  border-radius: 18px;
  border: 1px solid #e8e1d5;
  background: #ffffff;
  box-shadow: 0 4px 16px -4px rgba(28, 25, 23, 0.05);
`;

export const QuickHead = styled.div`
  text-align: center;
`;

export const QuickTitle = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  font-family: ${fontFamily.display};
  font-size: 1.02rem;
  font-weight: 800;
  color: #1c1917;
`;

export const QuickBadge = styled.span`
  display: inline-block;
  padding: 0.1rem 0.55rem;
  border-radius: 6px;
  background: #ea580c;
  color: #ffffff;
  font-style: italic;
  font-weight: 800;
`;

export const QuickSub = styled.p`
  margin-top: 0.15rem;
  font-size: 0.6875rem;
  font-weight: 600;
  color: #57534e;
`;

export const QuickGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 0.5rem;

  @media (min-width: 480px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const QuickTile = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  border-radius: 12px;
  background: #faf7f2;
  border: 1px solid #e8e1d5;
  padding: 0.25rem;
  text-decoration: none;
  box-shadow: 0 2px 6px rgba(28, 25, 23, 0.04);
  transition: transform 0.18s ease, border-color 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #ea580c;
  }

  img {
    width: 100%;
    aspect-ratio: 1;
    display: block;
    background: #f3ece2;
    object-fit: cover;
    border-radius: 8px;
  }

  span {
    margin-top: 0.25rem;
    font-size: 0.65rem;
    font-weight: 700;
    color: #1c1917;
    text-align: center;
    line-height: 1.2;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
`;
