import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  cardHover,
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  secondaryButton,
  smallButton,
} from '@/theme';

export const Wrap = styled.section`
  margin-top: 2.5rem;
`;

export const Card = styled.article`
  ${cardSurface}
  ${cardHover}
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  overflow: hidden;
`;

export const CoverLink = styled(Link)`
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  background: var(--color-bg-alt);
  overflow: hidden;
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.75rem 0.85rem 0.85rem;
  flex: 1 1 auto;
`;

export const CardTitle = styled(Link)`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    color: var(--color-primary);
  }
`;

export const FooterRow = styled.div`
  margin-top: auto;
  padding-top: 0.35rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const PriceText = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-text);
`;

export const Reason = styled.p`
  margin: 0;
  font-size: ${fontSizes.caption};
  line-height: 1.4;
  color: var(--color-text-secondary);
`;

export const Heading = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const Subheading = styled.p`
  margin: 0.15rem 0 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const Rail = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: min(72%, 15rem);
  gap: 0.875rem;
  margin: 1rem calc(clamp(1rem, 2.5vw, 2rem) * -1) 0;
  padding: 0 clamp(1rem, 2.5vw, 2rem) 0.5rem;
  scroll-padding-inline: clamp(1rem, 2.5vw, 2rem);
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  & > * {
    scroll-snap-align: start;
  }

  ${media.lg} {
    grid-auto-columns: calc((100% - 3 * 1rem) / 4);
    gap: 1rem;
    margin-inline: 0;
    padding-inline: 0;
    scroll-padding-inline: 0;
  }
`;

export const AddBtn = styled.button`
  ${secondaryButton}
  ${smallButton}
`;
