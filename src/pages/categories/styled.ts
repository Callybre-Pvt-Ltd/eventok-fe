import styled from 'styled-components';
import { fontFamily, fontSizes } from '@/theme';

export const Container = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 1.5rem clamp(1rem, 2.5vw, 2rem) 4rem;
`;

export const TitleBlock = styled.header`
  margin-bottom: 1.25rem;
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Lead = styled.p`
  margin: 0.35rem 0 0;
  font-size: ${fontSizes.md};
  color: var(--color-text-secondary);
`;

export const SearchRow = styled.div`
  max-width: 26rem;
  margin-bottom: 1.5rem;
`;
