import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { chip, fontFamily, fontSizes } from '@/theme';

export const Title = styled.h2`
  max-width: 40rem;
  margin: 0 0 0.625rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 800;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Text = styled.p`
  max-width: 48rem;
  margin: 0;
  font-size: ${fontSizes.md};
  line-height: 1.65;
  color: var(--color-text-secondary);
`;

export const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.25rem 0;
  padding: 0;
  list-style: none;
`;

export const CategoryLink = styled(Link)<{ $active?: boolean }>`
  ${chip}
  text-decoration: none;
`;
