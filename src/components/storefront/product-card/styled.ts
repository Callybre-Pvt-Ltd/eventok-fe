import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import {
  cardHover,
  cardSurface,
  fontFamily,
  fontSizes,
  iconButton,
  media,
  primaryButton,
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

  ${Card}:hover & > img {
    transform: scale(1.04);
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
  align-items: baseline;
  gap: 0.25rem;
  margin-top: auto;
`;

export const Actions = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const AddButton = styled.button<{ $added: boolean }>`
  ${iconButton}
  ${({ $added }) =>
    $added &&
    css`
      border-color: var(--color-primary);
      background: var(--color-primary-light);
      color: var(--color-primary-hover);
    `}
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
  flex: 1 1 auto;
  min-height: 40px;
`;
