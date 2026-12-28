import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { cardHover, cardSurface, fontSizes, media, shadows } from '@/theme';

export const CategoryGrid = styled.div`
  --cards: 2;
  --gap: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: var(--gap);

  && > * {
    flex: 0 0 calc((100% - (var(--cards) - 1) * var(--gap)) / var(--cards));
    min-width: 0;
  }

  && > [data-fill-row='true'] {
    flex-grow: 1;
    min-height: 7.5rem;
  }

  ${media.sm} {
    --cards: 3;
    --gap: 0.875rem;
  }

  ${media.md} {
    --cards: 4;
    --gap: 1rem;
  }

  ${media.xl} {
    --cards: 6;
  }
`;

export const Root = styled(Link)`
  ${cardSurface}
  ${cardHover}
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  text-decoration: none;
  box-shadow: ${shadows.sm};
`;

export const PhotoWrap = styled.div`
  aspect-ratio: 3 / 2;
  flex-shrink: 0;
  overflow: hidden;
  background: var(--color-bg-alt);
`;

export const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.25s ease;

  ${Root}:hover & {
    transform: scale(1.04);
  }
`;

export const Name = styled.span`
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  min-height: 3.75rem;
  padding: 0.625rem 0.75rem;

  ${media.sm} {
    min-height: 4rem;
    padding: 0.75rem 0.875rem;
  }
`;

export const NameText = styled.span`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-text);
`;
