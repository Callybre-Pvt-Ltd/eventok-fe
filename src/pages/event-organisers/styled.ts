import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, primaryButton, secondaryButton } from '@/theme';

export const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 2.5vw, 2rem) 1rem;
`;

export const Title = styled.h1`
  max-width: 48rem;
  margin: 0 0 0.75rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export const Primary = styled(Link)`
  ${primaryButton}
`;

export const Secondary = styled(Link)`
  ${secondaryButton}
`;
