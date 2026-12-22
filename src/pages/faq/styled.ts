import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { cardSurface, fontFamily, fontSizes, primaryButton } from '@/theme';

export const Page = styled.div`
  display: grid;
  gap: 1.5rem;
  justify-items: start;
  max-width: 820px;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 2.5vw, 2rem) 4rem;
`;

export const Title = styled.h1`
  margin: 0 0 0.5rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Intro = styled.p`
  margin: 0;
  font-size: ${fontSizes.md};
  color: var(--color-text-secondary);
`;

export const List = styled.div`
  ${cardSurface}
  display: grid;
  width: 100%;
  padding: 0 1.25rem;
`;

export const Item = styled.section`
  padding: 1.125rem 0;

  & + & {
    border-top: 1px solid var(--color-border);
  }

  h2 {
    margin: 0 0 0.375rem;
    font-size: ${fontSizes.md};
    font-weight: 700;
    color: var(--color-text);
  }

  p {
    margin: 0;
    font-size: ${fontSizes.sm};
    line-height: 1.65;
    color: var(--color-text-secondary);
  }
`;

export const ContactLink = styled(Link)`
  ${primaryButton}
`;
