import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  fontFamily,
  fontSizes,
  media,
  pageWidth,
  primaryButton,
} from '@/theme';

export const Page = styled.div`
  display: grid;
  ${pageWidth}
  gap: 1rem;
  padding-block: 1rem;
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

export const Layout = styled.div`
  display: grid;
  gap: 1rem;
  align-items: start;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 23rem;
  }
`;

export const Side = styled.aside`
  display: grid;
  gap: 1rem;
`;

export const ContactLink = styled(Link)`
  ${primaryButton}
`;
