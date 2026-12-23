import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  cardHover,
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  radii,
  smallButton,
} from '@/theme';

export const Card = styled.article<{ $width?: string }>`
  ${cardSurface}
  ${cardHover}
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => $width ?? '100%'};
  height: 100%;
  overflow: hidden;
`;

export const Media = styled(Link)`
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  background: var(--color-bg-alt);
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.35s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

export const EmptyMedia = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: var(--color-bg-alt);
  color: var(--color-text-secondary);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 500;
`;

export const WishButton = styled.button<{ $active: boolean }>`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  min-width: 36px;
  min-height: 36px;
  border: none;
  border-radius: ${radii.full};
  background: var(--color-glass);
  color: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-text-secondary)'};
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.86)};
  transition: color 0.2s ease, transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    color: var(--color-primary);
    opacity: 1;
    transform: scale(1.08);
  }

  &:active {
    transform: scale(0.92);
  }
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.875rem;
  flex: 1 1 auto;
  min-width: 0;

  ${media.belowSm} {
    padding: 0.625rem;
  }
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-width: 0;
`;

export const TitleLink = styled(Link)`
  flex: 1 1 auto;
  min-width: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  line-height: 1.35;

  ${media.belowSm} {
    font-size: ${fontSizes.sm};
  }

  color: var(--color-text);
  text-decoration: none;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

  &:hover {
    color: var(--color-primary);
  }
`;

export const PriceRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 0.5rem;
  margin-top: auto;
  padding-top: 0.15rem;
`;

export const PriceGroup = styled.div`
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
  min-width: 0;
  flex-wrap: wrap;
`;

export const Price = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-text);
`;

export const Rating = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  flex-shrink: 0;
  font-size: ${fontSizes.caption};
  font-weight: 600;
  color: var(--color-text);

  svg {
    color: var(--color-gold);
  }
`;

export const OnwardsLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 500;
  color: var(--color-text-secondary);
`;

export const BookButton = styled.button`
  ${primaryButton}
  ${smallButton}

  ${media.belowSm} {
    width: 100%;
    min-height: 40px;
  }
`;
