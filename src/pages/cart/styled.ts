import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  radii,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Page = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.25rem clamp(1rem, 2.5vw, 2rem) 4rem;
`;

export const Title = styled.h1`
  margin: 0 0 1.25rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 21rem;
    align-items: start;
  }
`;

export const Lines = styled.div`
  display: grid;
  gap: 0.75rem;
`;

export const LineCard = styled.article`
  ${cardSurface}
  display: grid;
  grid-template-columns: 5.5rem minmax(0, 1fr) auto;
  gap: 1rem;
  padding: 0.875rem;
`;

export const LineImage = styled.img`
  width: 5.5rem;
  height: 5.5rem;
  border-radius: ${radii.control};
  object-fit: cover;
`;

export const LineNoImage = styled.div`
  display: grid;
  place-items: center;
  width: 5.5rem;
  height: 5.5rem;
  padding: 0.5rem;
  border-radius: ${radii.control};
  background: var(--color-bg-alt);
  font-size: ${fontSizes.xs};
  text-align: center;
  color: var(--color-text-muted);
`;

export const LineBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`;

export const LineTitle = styled(Link)`
  font-size: ${fontSizes.md};
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-text);
  text-decoration: none;
  overflow-wrap: anywhere;

  &:hover {
    color: var(--color-primary-hover);
  }
`;

export const LineExtra = styled.span`
  font-size: ${fontSizes.caption};
  color: var(--color-text-secondary);
`;

export const LinePrice = styled.span`
  margin-top: auto;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const RemoveButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: start;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: ${radii.control};
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;

  &:hover {
    background: ${brandColors.danger50};
    color: ${brandColors.danger700};
  }
`;

export const Summary = styled.aside`
  ${cardSurface}
  display: grid;
  gap: 0.875rem;
  padding: 1.25rem;

  ${media.lg} {
    position: sticky;
    top: 9.5rem;
  }
`;

export const SummaryTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const SummaryRow = styled.div<{ $strong?: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${({ $strong }) => ($strong ? fontSizes.lg : fontSizes.sm)};
  font-weight: ${({ $strong }) => ($strong ? 700 : 500)};
  font-variant-numeric: tabular-nums;
  color: ${({ $strong }) =>
    $strong ? 'var(--color-text)' : 'var(--color-text-secondary)'};
`;

export const SummaryNote = styled.p`
  margin: 0;
  font-size: ${fontSizes.caption};
  line-height: 1.5;
  color: var(--color-text-secondary);
`;

export const CheckoutButton = styled.button`
  ${primaryButton}
  width: 100%;
  min-height: 48px;
`;

export const EmptyLink = styled(Link)`
  ${primaryButton}
`;
