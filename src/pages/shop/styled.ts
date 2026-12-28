import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  chip,
  fontFamily,
  fontSizes,
  media,
  pageWidth,
  radii,
  textButton,
} from '@/theme';

export const Page = styled.div`
  ${pageWidth}
  padding-block: 1rem 2rem;
`;

export const Breadcrumbs = styled.nav`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: ${fontSizes.caption};
  color: var(--color-text-muted);
`;

export const Crumb = styled(Link)`
  color: var(--color-text-secondary);
  text-decoration: none;

  &:hover {
    color: var(--color-primary-hover);
  }
`;

export const CrumbCurrent = styled.span`
  color: var(--color-text);
  font-weight: 600;
`;

export const TitleRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.75rem;
  margin: 0.5rem 0 1rem;
`;

export const PageTitle = styled.h1`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const ResultsCount = styled.span`
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: 17.5rem minmax(0, 1fr);
  }
`;

export const FiltersColumn = styled.aside`
  display: none;

  ${media.lg} {
    display: block;
    align-self: start;
    padding: 1.25rem;
    border: 1px solid var(--color-border);
    border-radius: ${radii.lg};
    background: var(--color-surface);
  }
`;

export const Results = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
  container-type: inline-size;
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  & > :first-child {
    flex: 1 1 100%;
  }

  & > :last-child {
    flex: 1 1 0;
    min-width: 0;
  }

  ${media.md} {
    flex-wrap: nowrap;

    & > :first-child {
      flex: 1 1 auto;
    }

    & > :last-child {
      flex: 0 0 16rem;
    }
  }
`;

export const FiltersButton = styled.div`
  ${media.lg} {
    display: none;
  }
`;

export const ActiveFiltersWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

export const ActiveFilterChip = styled.button<{ $active: boolean }>`
  ${chip}
  min-height: 32px;
`;

export const ClearAllBtn = styled.button`
  ${textButton}
`;

export const GuideTitle = styled.h2`
  margin: 0 0 0.5rem;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 700;
  color: var(--color-text);
`;

export const ClosestNote = styled.p`
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: ${radii.control};
  background: var(--color-highlight);
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: var(--color-text);
`;

export const Grid = styled.div<{ $updating?: boolean }>`
  --cards: 2;
  --gap: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap);
  opacity: ${({ $updating }) => ($updating ? 0.6 : 1)};
  transition: opacity 0.15s ease;

  && > * {
    flex: 0 0 calc((100% - (var(--cards) - 1) * var(--gap)) / var(--cards));
    min-width: 0;
    height: auto;
  }

  && > a:last-child {
    flex-grow: 1;
    min-height: 8rem;
  }

  @container (min-width: 40rem) {
    --cards: 3;
    --gap: 1rem;
  }

  @container (min-width: 64rem) {
    --cards: 4;
  }

  @container (min-width: 80rem) {
    --cards: 5;
  }
`;

export const SkeletonCard = styled.div`
  aspect-ratio: 0.82;
  border-radius: ${radii.lg};
  background: var(--color-bg-alt);
  animation: shopPulse 1.4s ease-in-out infinite alternate;

  @keyframes shopPulse {
    from {
      opacity: 0.5;
    }
    to {
      opacity: 1;
    }
  }
`;

export const DrawerActions = styled.div`
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.75rem;
  padding: 0.25rem 0 env(safe-area-inset-bottom);
`;

export const ShowMoreRow = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1rem;
`;
