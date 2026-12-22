import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { cardHover, cardSurface, fontSizes, media } from '@/theme';

export const CategoryGrid = styled.div`
  display: grid;
  gap: 0.75rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  ${media.md} {
    gap: 1.25rem;
    grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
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
`;

export const PhotoWrap = styled.div`
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background: var(--color-bg-alt);
`;

export const Photo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
`;

export const Name = styled.span`
  padding: 0.75rem 0.875rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-text);
`;
