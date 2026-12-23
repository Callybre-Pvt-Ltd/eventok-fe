import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export const Tile = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  padding: 1.25rem;
  border: 1px dashed var(--color-border-strong);
  border-radius: ${radii.lg};
  background: var(--color-surface-warm);
  color: var(--color-text);
  text-align: center;
  text-decoration: none;

  strong {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-size: ${fontSizes.md};
    font-weight: 700;
    color: var(--color-primary-hover);
  }

  span {
    max-width: 22rem;
    font-size: ${fontSizes.caption};
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  &:hover {
    border-color: var(--color-primary);
  }
`;
