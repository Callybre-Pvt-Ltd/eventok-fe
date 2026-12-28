import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes } from '@/theme';

export const Section = styled.section`
  margin-top: 1.5rem;
`;

export const Heading = styled.h2`
  margin: 0 0 0.75rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const Tips = styled.div`
  display: grid;
  gap: 0.875rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
`;

export const Tip = styled(Link)`
  ${cardSurface}
  display: grid;
  gap: 0.375rem;
  align-content: start;
  padding: 1rem;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: var(--color-text-secondary);
  text-decoration: none;

  svg {
    color: var(--color-primary);
  }

  strong {
    color: var(--color-text);
  }

  &:hover {
    border-color: var(--color-primary);
  }
`;
