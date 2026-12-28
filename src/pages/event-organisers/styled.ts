import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, pageWidth, primaryButton, secondaryButton } from '@/theme';

export const Page = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  ${pageWidth}
  padding-block: 0 1rem;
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
