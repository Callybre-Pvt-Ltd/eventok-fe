import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { cardSurface, fontSizes, primaryButton } from '@/theme';

export const Section = styled.section`
  ${cardSurface}
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
  width: calc(100% - 2 * clamp(0.75rem, 1.75vw, 1.5rem));
  max-width: 109rem;
  margin: 0 auto;
  padding: 1.25rem;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const Text = styled.p`
  max-width: 62ch;
  margin: 0.375rem 0 0;
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const PrimaryLink = styled(Link)`
  ${primaryButton}
`;
