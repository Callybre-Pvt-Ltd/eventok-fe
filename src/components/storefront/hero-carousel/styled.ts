import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  cardHover,
  cardSurface,
  fontFamily,
  fontSizes,
  iconButton,
  media,
  pageWidth,
  primaryButton,
  radii,
  smallButton,
} from '@/theme';

export const HeroSection = styled.section`
  width: 100%;
  background: var(--color-bg);
  padding-block: 0.875rem 0.25rem;
`;

export const HeroBento = styled.div`
  ${pageWidth}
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
  ${primaryButton}
  min-height: 48px;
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
  ${iconButton}
`;

export const ManageLink = styled(Link)`
  position: absolute;
  top: 0.875rem;
  right: 0.875rem;
  z-index: 25;
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 36px;
  padding: 0.35rem 0.75rem;
  border: 1px solid var(--color-border-strong);
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.92);
  color: var(--color-text);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 700;
  text-decoration: none;
  backdrop-filter: blur(6px);
  transition: border-color 0.18s ease, background-color 0.18s ease,
    color 0.18s ease;

  &:hover {
    border-color: var(--color-primary);
    background: var(--color-primary-light);
    color: var(--color-primary-hover);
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

export const OfferCtaPill = styled.span`
  ${primaryButton}
  ${smallButton}
  margin-top: 0.5rem;
`;

export const OfferCard = styled(Link)`
  ${cardSurface}
  ${cardHover}
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 1.25rem 1.35rem;
  background: var(--color-primary-light);
  color: var(--color-text);
  text-decoration: none;

  &:hover ${OfferCtaPill} {
    background: var(--color-primary-hover);
  }
`;

export const OfferBg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right 55%;
  transition: transform 0.35s ease;

  ${OfferCard}:hover & {
    transform: scale(1.04);
  }
`;

export const OfferScrim = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    95deg,
    rgba(255, 247, 237, 0.97) 0%,
    rgba(255, 247, 237, 0.94) 55%,
    rgba(255, 247, 237, 0.62) 100%
  );

  ${media.md} {
    background: linear-gradient(
      95deg,
      rgba(255, 247, 237, 0.98) 0%,
      rgba(255, 247, 237, 0.92) 48%,
      rgba(255, 247, 237, 0.68) 72%,
      rgba(255, 247, 237, 0.22) 100%
    );
  }
`;

export const OfferBody = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.375rem;
  max-width: 22rem;
`;

export const OfferHeadline = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 800;
  line-height: 1.25;
  color: var(--color-text);
`;

export const OfferSub = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: var(--color-text-secondary);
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

export const QuickTitle = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-text);
`;

export const QuickSub = styled.p`
  margin: 0.125rem 0 0;
  font-size: ${fontSizes.caption};
  color: var(--color-text-secondary);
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
