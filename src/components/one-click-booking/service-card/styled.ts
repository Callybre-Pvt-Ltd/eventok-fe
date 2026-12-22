import styled from 'styled-components';
import { cardSurface, fontSizes, media, textButton } from '@/theme';

export const Card = styled.article<{ $selected: boolean }>`
  ${cardSurface}
  display: flex;
  flex-direction: column;
  overflow: hidden;

  ${media.belowMd} {
    display: grid;
    grid-template-columns: 6.5rem minmax(0, 1fr);
    align-items: start;
  }

  border-color: ${({ $selected }) =>
    $selected ? 'var(--color-primary)' : 'var(--color-border)'};
`;

export const Photo = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  background: var(--color-bg-alt);

  ${media.belowMd} {
    height: 100%;
    max-height: 10rem;
    aspect-ratio: auto;
  }
`;

export const NoPhoto = styled.div`
  display: grid;
  place-items: center;
  aspect-ratio: 16 / 9;
  background: var(--color-bg-alt);
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);

  ${media.belowMd} {
    height: 100%;
    max-height: 10rem;
    aspect-ratio: auto;
    font-size: ${fontSizes.xs};
  }
`;

export const Body = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
`;

export const Name = styled.h3`
  margin: 0;
  font-size: ${fontSizes.md};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
`;

export const Included = styled.p`
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

export const Foot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const ExtrasToggle = styled.button`
  ${textButton}
  align-self: flex-start;
`;

export const Extras = styled.div`
  display: grid;
  gap: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
`;

export const AddonRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text);
`;
