import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  chip,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  radii,
  secondaryButton,
  shadows,
} from '@/theme';

export const Band = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.xl};
  background: var(--color-surface-warm);
  box-shadow: ${shadows.sm};

  ${media.md} {
    padding: 2rem;
    gap: 2rem;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
    gap: 2.5rem;
    align-items: center;
    padding: 2.25rem 2.5rem;
  }
`;

export const LeadColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  min-width: 0;
`;

export const Title = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.375rem, 2.4vw, 1.875rem);
  font-weight: 800;
  line-height: 1.22;
  letter-spacing: -0.02em;
  color: var(--color-text);
  text-wrap: balance;
`;

export const Text = styled.p`
  margin: 0;
  max-width: 42rem;
  font-size: ${fontSizes.md};
  line-height: 1.6;
  color: var(--color-text-secondary);
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.375rem;
`;

export const PrimaryAction = styled(Link)`
  ${primaryButton}
`;

export const SecondaryAction = styled(Link)`
  ${secondaryButton}
`;

export const DirectoryPanel = styled.div`
  min-width: 0;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.lg};
  background: var(--color-surface);

  ${media.md} {
    padding: 1.25rem;
  }
`;

export const DirectoryHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.875rem;
`;

export const DirectoryTitle = styled.h3`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const CategoryLink = styled(Link)<{ $active?: boolean }>`
  ${chip}
  min-height: 32px;
  padding: 0.35rem 0.75rem;
  font-size: ${fontSizes.xs};
  text-decoration: none;
`;
