import styled from 'styled-components';
import { fontSizes, fontWeight, media, radii } from '@/theme';

export const DocumentGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.85rem;

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const DocumentCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 1rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
`;

export const DocumentName = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.medium};
  color: var(--color-text);
`;

export const DocumentMeta = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;

export const DocumentActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: auto;
  padding-top: 0.35rem;
`;
