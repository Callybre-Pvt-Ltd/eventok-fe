import styled from 'styled-components';
import { fontSizes } from '@/theme';

export const Note = styled.p`
  display: flex;
  gap: 0.5rem;
  margin: 0;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
`;
