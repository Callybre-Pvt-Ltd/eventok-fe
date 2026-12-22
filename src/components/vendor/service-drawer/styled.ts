import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export const DrawerSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--color-border);

  &:last-child {
    border-bottom: none;
  }
`;

export const DrawerSectionTitle = styled.h4`
  margin: 0;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
`;

export const DrawerImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

export const DrawerThumb = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: ${radii.sm};
  border: 1px solid var(--color-border);
`;

export const DrawerText = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text);
  white-space: pre-line;
`;

export const DrawerList = styled.ul`
  display: grid;
  gap: 0.3rem;
  margin: 0;
  padding-left: 1.25rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text);
`;
