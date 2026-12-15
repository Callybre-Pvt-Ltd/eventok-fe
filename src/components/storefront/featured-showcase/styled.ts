import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const ShowcaseSection = styled.section`
  width: 100%;
  background: var(--color-bg);
  padding: 2rem clamp(1rem, 3vw, 2.5rem);

  ${media.lg} {
    padding: 2.75rem clamp(1.25rem, 3vw, 2.5rem);
  }
`;

export const ShowcaseInner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

export const SplitLayout = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.32fr);
    gap: 2.5rem;
  }
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const Eyebrow = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #ea580c;

  &::before {
    content: '';
    width: 1.5rem;
    height: 2px;
    background: #ea580c;
    border-radius: 2px;
  }
`;

export const Title = styled.h2`
  font-family: ${fontFamily.display};
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.025em;
  color: #1c1917;
`;

export const GridHeaderMeta = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 0.25rem;
`;

export const ChooseLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  color: #57534e;
`;

export const MiniTileGrid = styled.div`
  display: grid;
  gap: 0.65rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;

  ${media.sm} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const MiniTileCard = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  gap: 0.4rem;
  padding: 0.45rem;
  border-radius: 12px;
  border: 1px solid #e8e1d5;
  background: #ffffff;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(28, 25, 23, 0.04);
  transition: transform 0.18s ease, border-color 0.18s ease,
    box-shadow 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #ea580c;
    box-shadow: 0 8px 18px -4px rgba(234, 88, 12, 0.14);
  }
`;

export const MiniThumb = styled.img`
  width: 100%;
  aspect-ratio: 1;
  flex-shrink: 0;
  border-radius: 8px;
  object-fit: cover;
  background: #f3ece2;
`;

export const MiniLabel = styled.span`
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1.25;
  min-height: 2.5em;
  color: #1c1917;
  text-align: center;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const EditorialGrid = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: 1fr;

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StoryTile = styled(Link)`
  position: relative;
  display: flex;
  align-items: flex-end;
  height: 100%;
  min-height: 13.5rem;
  border-radius: 18px;
  overflow: hidden;
  text-decoration: none;
  background: #1c1917;
  box-shadow: 0 6px 20px -6px rgba(28, 25, 23, 0.16);
  transition: transform 0.22s ease;

  ${media.lg} {
    min-height: 15.5rem;
  }

  &:hover {
    transform: translateY(-3px);
  }
`;

export const StoryImg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  ${StoryTile}:hover & {
    transform: scale(1.05);
  }
`;

export const StoryScrim = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(28, 25, 23, 0.04) 20%,
    rgba(28, 25, 23, 0.78) 100%
  );
`;

export const StoryContent = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1.125rem;
`;

export const StoryText = styled.div`
  min-width: 0;
  flex: 1 1 auto;
`;

export const StoryEyebrow = styled.span`
  display: block;
  font-size: 0.625rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.78);
`;

export const StoryTitle = styled.h3`
  margin-top: 0.15rem;
  font-family: ${fontFamily.display};
  font-size: 1.15rem;
  font-weight: 800;
  color: #ffffff;
  line-height: 1.2;
`;

export const StoryDesc = styled.p`
  margin-top: 0.2rem;
  font-size: ${fontSizes.xs};
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.belowSm} {
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
  }
`;

export const StoryCircleBtn = styled.span`
  width: 2.2rem;
  height: 2.2rem;
  flex-shrink: 0;
  border-radius: ${radii.full};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #ea580c;
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(234, 88, 12, 0.36);
  transition: background 0.18s ease, transform 0.18s ease, box-shadow 0.18s ease;

  ${StoryTile}:hover & {
    background: #c2410c;
    transform: translateX(3px);
    box-shadow: 0 6px 18px rgba(234, 88, 12, 0.45);
  }
`;
