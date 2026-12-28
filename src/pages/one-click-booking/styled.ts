import styled from 'styled-components';
import { fontFamily, fontSizes, pageWidth } from '@/theme';

export const Page = styled.div`
  ${pageWidth}
  padding-block: 1rem 2rem;
`;

export const Head = styled.header`
  margin-bottom: 1rem;
`;

export const Title = styled.h1`
  margin: 0 0 0.25rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Lead = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const Question = styled.h2`
  margin: 0 0 0.875rem;
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;
