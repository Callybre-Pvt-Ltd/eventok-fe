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

export const Page = styled.div`
  display: grid;
  gap: clamp(2.5rem, 6vw, 4rem);
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 2.5vw, 2rem) 4rem;
`;

export const Intro = styled.section`
  display: grid;
  gap: 1.5rem;
  align-items: center;

  ${media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3rem;
  }
`;

export const Title = styled.h1`
  margin: 0 0 1rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const IntroText = styled.p`
  margin: 0 0 0.75rem;
  max-width: 60ch;
  font-size: ${fontSizes.md};
  line-height: 1.65;
  color: var(--color-text-secondary);
`;

export const IntroPhoto = styled.img`
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: ${radii.lg};
  object-fit: cover;
  background: var(--color-bg-alt);
`;

export const Section = styled.section`
  display: grid;
  gap: 1.25rem;
`;

export const Heading = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const CardGrid = styled.div<{ $columns: number }>`
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: repeat(
      ${({ $columns }) => $columns},
      minmax(0, 1fr)
    );
  }
`;

export const Card = styled.div`
  ${cardSurface}
  padding: 1.25rem;

  h3 {
    margin: 0 0 0.375rem;
    font-size: ${fontSizes.md};
    font-weight: 700;
    color: var(--color-text);
  }

  p {
    margin: 0;
    font-size: ${fontSizes.sm};
    line-height: 1.6;
    color: var(--color-text-secondary);
  }
`;

export const StepNumber = styled.span`
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 0.875rem;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-primary-dark);
`;

export const CtaBand = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  padding: clamp(1.25rem, 4vw, 2rem);
  border-radius: ${radii.lg};
  background: var(--color-bg-alt);
`;

export const CtaLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const CtaLink = styled(Link)`
  ${primaryButton}
`;

export const CtaSecondary = styled(Link)`
  ${secondaryButton}
`;
