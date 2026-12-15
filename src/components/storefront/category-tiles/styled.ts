import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const HeaderWrap = styled.div`
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
`;

export const EyebrowBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  margin-bottom: 0.85rem;
  border-radius: 9999px;
  background: rgba(234, 88, 12, 0.08);
  border: 1px solid rgba(234, 88, 12, 0.2);
  color: var(--color-primary);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;

  [data-theme='dark'] & {
    background: rgba(234, 88, 12, 0.15);
    border-color: rgba(234, 88, 12, 0.3);
  }
`;

export const FilterContainer = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  margin-bottom: 2.25rem;
`;

export const FilterScroll = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow-x: auto;
  max-width: 100%;
  padding: 0.25rem 0.5rem 0.5rem;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.md} {
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.625rem;
  }
`;

export const FilterPill = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 1rem;
  border-radius: 9999px;
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-surface)'};
  color: ${({ $active }) =>
    $active ? '#ffffff' : 'var(--color-text-secondary)'};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: ${({ $active }) => ($active ? '700' : '600')};
  cursor: pointer;
  white-space: nowrap;
  box-shadow: ${({ $active }) =>
    $active
      ? '0 4px 14px -2px rgba(234, 88, 12, 0.32)'
      : '0 1px 3px rgba(0, 0, 0, 0.03)'};
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  [data-theme='light'] & {
    background: ${({ $active }) =>
      $active ? 'var(--color-primary)' : '#ffffff'};
  }

  &:hover {
    color: ${({ $active }) => ($active ? '#ffffff' : 'var(--color-text)')};
    border-color: var(--color-primary);
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }
`;

export const FilterPillCount = styled.span<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  border-radius: 9999px;
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1;
  background: ${({ $active }) =>
    $active ? 'rgba(255, 255, 255, 0.28)' : 'var(--color-surface-hover)'};
  color: ${({ $active }) =>
    $active ? '#ffffff' : 'var(--color-text-secondary)'};
  transition: all 0.2s ease;
`;

export const Grid = styled.div`
  display: grid;
  gap: clamp(0.75rem, 2.5vw, 1rem);
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: 1fr;

  & > * {
    min-width: 0;
    width: 100%;
    height: 100%;
    display: flex;
  }

  @media (min-width: 380px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;
  }

  ${media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.25rem;
  }

  ${media.lg} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1.5rem;
  }

  ${media.xl} {
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 1.5rem;
  }
`;

export const Tile = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  text-decoration: none;
  overflow: hidden;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.04),
    0 2px 8px -2px rgba(0, 0, 0, 0.05);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;

  [data-theme='light'] & {
    background: #ffffff;
    border-color: rgba(226, 220, 210, 0.85);

    &:hover {
      border-color: var(--color-primary);
      transform: translateY(-5px);
      box-shadow: 0 16px 32px -8px rgba(234, 88, 12, 0.16),
        0 4px 12px -2px rgba(0, 0, 0, 0.05);
    }
  }

  [data-theme='dark'] & {
    background: var(--color-surface);
    border-color: var(--color-border);

    &:hover {
      border-color: var(--color-primary);
      transform: translateY(-5px);
      box-shadow: 0 16px 32px -8px rgba(0, 0, 0, 0.45),
        0 0 0 1px rgba(234, 88, 12, 0.35);
    }
  }
`;

export const TileMedia = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 11;
  flex-shrink: 0;
  overflow: hidden;
  background: var(--color-surface-hover);
`;

export const TileImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);

  ${Tile}:hover & {
    transform: scale(1.07);
  }
`;

export const TileOverlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.15) 0%,
    rgba(0, 0, 0, 0) 35%,
    rgba(0, 0, 0, 0.25) 100%
  );
  transition: opacity 0.3s ease;

  [data-theme='dark'] & {
    background: linear-gradient(
      180deg,
      rgba(10, 14, 24, 0.25) 0%,
      rgba(10, 14, 24, 0) 35%,
      rgba(10, 14, 24, 0.5) 100%
    );
  }
`;

export const TileBadge = styled.span`
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  font-family: ${fontFamily.body};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  background: rgba(255, 255, 255, 0.94);
  color: var(--color-primary);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.85);
  pointer-events: none;

  [data-theme='dark'] & {
    background: rgba(22, 27, 40, 0.9);
    color: #fed7aa;
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
  }
`;

export const TileHoverAction = styled.div`
  position: absolute;
  bottom: 0.65rem;
  right: 0.65rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  background: var(--color-primary);
  color: #ffffff;
  font-family: ${fontFamily.body};
  font-size: 0.6875rem;
  font-weight: 700;
  box-shadow: 0 4px 10px rgba(234, 88, 12, 0.35);
  opacity: 0;
  transform: translateY(4px);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;

  ${Tile}:hover & {
    opacity: 1;
    transform: translateY(0);
  }

  ${media.belowMd} {
    display: none;
  }
`;

export const TileBody = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.625rem;
  flex: 1 1 auto;
  padding: 0.875rem 1rem;
  min-height: 4.75rem;

  ${media.belowSm} {
    padding: 0.75rem 0.85rem;
    min-height: 4.35rem;
  }
`;

export const TileTitleWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;
`;

export const TileName = styled.span`
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  line-height: 1.25;
  min-height: 2.5em;
  color: var(--color-text);
  transition: color 0.2s ease;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  ${media.sm} {
    font-size: ${fontSizes.md};
  }

  ${Tile}:hover & {
    color: var(--color-primary);
  }
`;

export const TileSubtitle = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 500;
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const TileAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 50%;
  flex-shrink: 0;
  background: rgba(234, 88, 12, 0.08);
  color: var(--color-primary);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  [data-theme='dark'] & {
    background: rgba(234, 88, 12, 0.16);
    color: #fb923c;
  }

  ${Tile}:hover & {
    background: var(--color-primary);
    color: #ffffff;
    transform: translateX(3px);
  }
`;

export const FooterExploreWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 2.75rem;
`;

export const FooterExploreCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  max-width: 48rem;
  padding: clamp(1rem, 3vw, 1.25rem) clamp(1rem, 4vw, 1.75rem);
  border-radius: ${radii.xl};
  background: var(--color-surface);
  border: 1px dashed var(--color-border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);

  ${media.md} {
    flex-direction: row;
    gap: 1.5rem;
  }
`;

export const FooterExploreText = styled.p`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
  text-align: center;

  strong {
    color: var(--color-text);
  }

  ${media.md} {
    text-align: left;
  }
`;

export const FooterExploreBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.25rem;
  border-radius: 9999px;
  background: var(--color-primary);
  color: #ffffff;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.28);
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(234, 88, 12, 0.38);
    color: #ffffff;
  }

  &:active {
    transform: scale(0.97);
  }
`;
