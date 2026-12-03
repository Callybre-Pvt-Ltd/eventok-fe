import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { brandColors } from '@/theme/brand';
import { fontFamily, fontSizes, radii } from '@/theme';

export const Wrap = styled.section`
  margin-top: 2rem;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin-bottom: 1rem;
`;

export const Heading = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.xl};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const Subheading = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const FilterChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.9rem;
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  padding: 0.3rem 0.75rem;
  border-radius: ${radii.full};
  border: 1px solid
    ${({ $active }) => ($active ? brandColors.pink500 : 'var(--color-border)')};
  background: ${({ $active }) =>
    $active ? brandColors.pink500 : 'var(--color-surface)'};
  color: ${({ $active }) => ($active ? '#ffffff' : 'var(--color-text)')};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;

  &:hover {
    border-color: ${brandColors.pink500};
  }
`;

export const Grid = styled.div<{ $compact?: boolean }>`
  display: grid;
  grid-template-columns: repeat(
    auto-fill,
    minmax(
      min(100%, ${({ $compact }) => ($compact ? '12.5rem' : '14.25rem')}),
      1fr
    )
  );
  gap: 0.9rem;

  @media (max-width: 479px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Card = styled.article`
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  transition: border-color 0.18s ease, transform 0.18s ease;

  &:hover {
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }
`;

export const CoverLink = styled(Link)`
  position: relative;
  display: block;
  aspect-ratio: 16 / 10;
  background: var(--color-bg-alt);
  overflow: hidden;
`;

export const CoverImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const FallbackCover = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: var(--color-text-muted);
`;

export const MatchPill = styled.span<{ $sameProvider?: boolean }>`
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.55rem;
  border-radius: ${radii.full};
  background: ${({ $sameProvider }) =>
    $sameProvider ? brandColors.pink500 : 'rgba(15, 23, 42, 0.84)'};
  color: #ffffff;
  font-size: 0.65rem;
  font-weight: 700;
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.75rem 0.85rem 0.85rem;
  flex: 1 1 auto;
`;

export const ReasonText = styled.span`
  font-size: 0.6875rem;
  font-weight: 700;
  color: var(--color-primary);
`;

export const CardTitle = styled(Link)`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    color: var(--color-primary);
  }
`;

export const FooterRow = styled.div`
  margin-top: auto;
  padding-top: 0.35rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const PriceText = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-text);
`;

export const AddBtn = styled.button<{ $added: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.38rem 0.75rem;
  border-radius: ${radii.full};
  border: 1.5px solid
    ${({ $added }) => ($added ? '#16a34a' : brandColors.pink500)};
  background: ${({ $added }) => ($added ? '#16a34a' : brandColors.pink500)};
  color: #ffffff;
  font-size: ${fontSizes.xs};
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.14s ease, transform 0.14s ease;

  &:hover {
    opacity: 0.92;
  }

  &:active {
    transform: scale(0.96);
  }
`;
