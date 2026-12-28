import styled from 'styled-components';
import { cardSurface, fontFamily, fontSizes, media } from '@/theme';

export const Card = styled.article<{ $selected: boolean }>`
  ${cardSurface}
  border-color: ${({ $selected }) =>
    $selected ? 'var(--color-primary)' : 'var(--color-border)'};
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1.25rem;
`;

export const Name = styled.h2`
  margin: 0 0 0.25rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text);
`;

export const ItemsTitle = styled.h3`
  margin: 0 0 0.75rem;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const Items = styled.ul`
  display: grid;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text);
`;

export const ItemText = styled.div`
  flex: 1;
  min-width: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
`;

export const Foot = styled.div`
  display: grid;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
`;

export const Buttons = styled.div`
  display: grid;
  gap: 0.625rem;

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.belowSm} {
    > :last-child {
      order: -1;
    }
  }
`;
