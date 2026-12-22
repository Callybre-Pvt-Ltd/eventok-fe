import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  radii,
  secondaryButton,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Card = styled.section`
  ${cardSurface}
  display: grid;
  gap: 1rem;
  max-width: 40rem;
  margin: 0 auto;
  padding: 1.5rem 1.25rem;

  ${media.md} {
    padding: 2rem;
  }
`;

export const Head = styled.div`
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  text-align: center;

  svg {
    color: ${brandColors.success500};
  }
`;

export const Title = styled.h1`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xxl};
  font-weight: 800;
  color: var(--color-text);
`;

export const Code = styled.span`
  padding: 0.375rem 0.875rem;
  border-radius: ${radii.sm};
  background: var(--color-primary-light);
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-primary-dark);
`;

export const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.625rem;
`;

export const BookingsLink = styled(Link)`
  ${primaryButton}
`;

export const AgainButton = styled.button`
  ${secondaryButton}
`;
