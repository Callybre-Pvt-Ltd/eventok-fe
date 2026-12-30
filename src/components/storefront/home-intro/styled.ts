import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  radii,
  secondaryButton,
  shadows,
} from '@/theme';

export const Band = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.xl};
  background: var(--color-surface-warm);
  box-shadow: ${shadows.sm};

  ${media.md} {
    padding: 2rem;
  }

  ${media.lg} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 2.5rem;
    padding: 2.25rem 2.5rem;
  }
`;

export const LeadColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.625rem;
  min-width: 0;
  flex: 1 1 auto;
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
  max-width: 48rem;
  font-size: ${fontSizes.md};
  line-height: 1.6;
  color: var(--color-text-secondary);
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;

  ${media.lg} {
    justify-content: flex-end;
  }
`;

export const PrimaryAction = styled(Link)`
  ${primaryButton}
`;

export const SecondaryAction = styled(Link)`
  ${secondaryButton}
`;
