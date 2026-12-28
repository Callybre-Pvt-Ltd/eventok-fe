import styled from 'styled-components';
import { brandColors, fontSizes, fontWeight, media, radii } from '@/theme';

export const DetailGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem 1.5rem;
  margin: 0;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Detail = styled.div<{ $wide?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  grid-column: ${({ $wide }) => ($wide ? '1 / -1' : 'auto')};
`;

export const DetailLabel = styled.dt`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.medium};
  color: var(--color-text-secondary);
`;

export const DetailValue = styled.dd`
  margin: 0;
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.medium};
  color: var(--color-text);
  overflow-wrap: anywhere;
`;

export const DocList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
  gap: 0.75rem;
`;

export const DocLink = styled.a`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.medium};
  text-align: center;
  text-decoration: none;
  color: var(--color-text);
  background: var(--color-surface);
  transition: border-color 0.15s ease;

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

export const DocPreview = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 5.5rem;
  overflow: hidden;
  border-radius: ${radii.sm};
  background: ${brandColors.gray100};
  color: ${brandColors.gray600};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const MutedText = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;
