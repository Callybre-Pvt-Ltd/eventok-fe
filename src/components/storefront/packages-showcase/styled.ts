import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  cardHover,
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  radii,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Toolbar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 1.5rem 0 1rem;

  ${media.md} {
    flex-direction: row;

    & > :first-child {
      flex: 1;
    }

    & > :last-child {
      flex: 0 0 16rem;
    }
  }
`;

export const Grid = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr));
  margin-top: 1.25rem;
`;

export const Card = styled(Link)`
  ${cardSurface}
  ${cardHover}
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  text-decoration: none;
`;

export const ImageWrap = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: var(--color-bg-alt);
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const ImageFallback = styled.div`
  display: grid;
  place-items: center;
  height: 100%;
  font-size: ${fontSizes.sm};
  color: var(--color-text-muted);
`;

export const SavingsTag = styled.span`
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: ${radii.sm};
  background: ${brandColors.success700};
  color: ${brandColors.white};
  font-size: ${fontSizes.xs};
  font-weight: 700;
`;

export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1rem 1.125rem 1.125rem;
`;

export const Name = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
`;

export const VendorLine = styled.span`
  margin-top: 0.15rem;
  font-size: ${fontSizes.caption};
  color: var(--color-text-secondary);
`;

export const Description = styled.p`
  margin: 0.75rem 0 0;
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const IncludesList = styled.ul`
  display: grid;
  gap: 0.35rem;
  margin: 0.75rem 0 0;
  padding: 0;
  list-style: none;
`;

export const IncludeItem = styled.li`
  display: flex;
  gap: 0.5rem;
  font-size: ${fontSizes.sm};
  line-height: 1.4;
  color: var(--color-text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.2rem;
    color: ${brandColors.success500};
  }
`;

export const MoreItems = styled.li`
  padding-left: 1.375rem;
  font-size: ${fontSizes.caption};
  color: var(--color-text-muted);
`;

export const Foot = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 1rem;
`;

export const PriceLabel = styled.span`
  display: block;
  font-size: ${fontSizes.xs};
  color: var(--color-text-muted);
`;

export const Price = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 800;
  color: var(--color-text);
`;

export const ViewLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-primary-hover);
`;
