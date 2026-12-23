import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  media,
  primaryButton,
  secondaryButton,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Page = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 1rem clamp(1rem, 2.5vw, 2rem) 7rem;

  ${media.lg} {
    padding-block: 1.5rem 4rem;
  }
`;

export const CategoryLink = styled.div`
  margin-bottom: 0.25rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;

  a {
    color: var(--color-primary-hover);
  }
`;

export const Title = styled.h1`
  margin: 0 0 1.25rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.25;
  color: var(--color-text);
  overflow-wrap: anywhere;
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr);

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 22rem;
    align-items: start;
    gap: 2.5rem;
  }
`;

export const Side = styled.div`
  display: grid;
  gap: 1.25rem;

  ${media.lg} {
    position: sticky;
    top: 9.5rem;
  }
`;

export const Details = styled.section`
  margin-top: 1.75rem;
  padding-top: 1.75rem;
  border-top: 1px solid var(--color-border);
`;

export const SectionTitle = styled.h2`
  margin: 0 0 0.75rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const SectionText = styled.p`
  max-width: 68ch;
  margin: 0;
  font-size: ${fontSizes.md};
  line-height: 1.65;
  white-space: pre-line;
  color: var(--color-text-secondary);
  overflow-wrap: anywhere;
`;

export const IncludedList = styled.ul`
  display: grid;
  gap: 0.75rem 1.5rem;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 17rem), 1fr));
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const IncludedItem = styled.li`
  display: flex;
  gap: 0.625rem;
  font-size: ${fontSizes.md};
  line-height: 1.45;
  color: var(--color-text);

  svg {
    flex-shrink: 0;
    margin-top: 0.2rem;
    color: ${brandColors.success500};
  }
`;

export const IncludedQuantity = styled.span`
  color: var(--color-text-secondary);
`;

export const Bullets = styled.ul`
  display: grid;
  gap: 0.5rem;
  max-width: 68ch;
  margin: 0;
  padding-left: 1.125rem;
  font-size: ${fontSizes.md};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const BackLink = styled(Link)`
  ${primaryButton}
`;

export const BottomBar = styled.div`
  position: fixed;
  inset: auto 0 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.625rem;
  padding: 0.75rem 1rem max(0.75rem, env(safe-area-inset-bottom));
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);

  ${media.lg} {
    display: none;
  }
`;

export const BottomBarLabel = styled.div`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;

export const BottomBarPrice = styled.div`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 800;
  color: var(--color-text);
`;

export const BottomCartButton = styled.button`
  ${secondaryButton}
  min-height: 48px;
  margin-left: auto;
  padding-inline: 0.875rem;
`;

export const BottomBookButton = styled.button`
  ${primaryButton}
  min-width: 7.5rem;
  min-height: 48px;
`;
