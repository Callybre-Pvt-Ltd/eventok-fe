import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontSizes, media, radii } from '@/theme';

export const Tile = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  min-width: 0;
  padding: 1rem 0.75rem;
  border: 1px dashed var(--color-border-strong);
  border-radius: ${radii.lg};
  background: var(--color-surface-warm);
  color: var(--color-text);
  text-align: center;
  text-decoration: none;
  transition: border-color 0.18s ease, background-color 0.18s ease,
    box-shadow 0.18s ease;

  ${media.sm} {
    padding: 1.25rem;
  }

  strong {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.375rem;
    font-size: ${fontSizes.md};
    font-weight: 700;
    color: var(--color-primary-hover);
  }

  svg {
    flex-shrink: 0;
  }

  span {
    max-width: 24rem;
    font-size: ${fontSizes.caption};
    line-height: 1.5;
    color: var(--color-text-secondary);
  }

  &:hover {
    border-color: var(--color-primary);
    background: var(--color-primary-light);
  }
`;
