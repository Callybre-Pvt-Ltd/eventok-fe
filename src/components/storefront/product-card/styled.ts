import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, radii } from '@/theme';

export const Card = styled.article<{ $width?: string }>`
  display: flex;
  flex-direction: column;
  width: ${({ $width }) => $width ?? '100%'};
  height: 100%;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid #e8e1d5;
  background: #ffffff;
  padding: 0.5rem;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: #ea580c;
    box-shadow: 0 8px 24px -6px rgba(28, 25, 23, 0.08);
    transform: translateY(-2px);
  }
`;

export const Media = styled(Link)`
  position: relative;
  display: block;
  margin: 0;
  border-radius: 12px;
  aspect-ratio: 1 / 0.9;
  overflow: hidden;
  background: #f3ece2;
`;

export const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.35s ease;

  ${Card}:hover & {
    transform: scale(1.04);
  }
`;

export const EmptyMedia = styled.div`
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: #f3ece2;
  color: var(--color-text-secondary);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 650;
`;

export const Ribbon = styled.span`
  display: none;
`;

export const NewChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  flex-shrink: 0;
  padding: 0.175rem 0.45rem;
  border-radius: 6px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #16a34a;
  font-family: ${fontFamily.body};
  font-size: 0.6875rem;
  font-weight: 700;
  line-height: 1.2;
  white-space: nowrap;
`;

export const WishButton = styled.button<{ $active: boolean }>`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  min-width: 36px;
  min-height: 36px;
  border: none;
  border-radius: ${radii.full};
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  color: ${({ $active }) => ($active ? '#ea580c' : '#57534e')};
  cursor: pointer;
  opacity: ${({ $active }) => ($active ? 1 : 0.86)};
  transition: color 0.2s ease, transform 0.2s ease, opacity 0.2s ease;

  &:hover {
    color: #ea580c;
    opacity: 1;
    transform: scale(1.08);
  }

  &:active {
    transform: scale(0.92);
  }
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.65rem 0.25rem 0.25rem;
  flex: 1 1 auto;
  min-width: 0;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-width: 0;
`;

export const TitleLink = styled(Link)`
  flex: 1 1 auto;
  min-width: 0;
  font-family: ${fontFamily.display};
  font-size: 0.875rem;
  font-weight: 700;
  line-height: 1.35;
  color: #1c1917;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  &:hover {
    color: #ea580c;
  }
`;

export const PriceRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 0.5rem;
  margin-top: auto;
  padding-top: 0.15rem;
`;

export const PriceGroup = styled.div`
  display: inline-flex;
  align-items: baseline;
  gap: 0.25rem;
  min-width: 0;
  flex-wrap: wrap;
`;

export const Price = styled.span`
  font-family: ${fontFamily.display};
  font-size: 0.95rem;
  font-weight: 800;
  color: #ea580c;
`;

export const OnwardsLabel = styled.span`
  font-size: 0.6875rem;
  font-weight: 500;
  color: #57534e;
`;

export const RatingText = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: #16a34a;
`;

export const InclusionHint = styled.span`
  font-size: 0.7rem;
  font-weight: 600;
  color: #57534e;
`;

export const Strike = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 600;
  color: var(--color-text-muted);
  text-decoration: line-through;
`;

export const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const SaveText = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: var(--color-text-secondary);
`;

export const OffChip = styled.span`
  padding: 0.1875rem 0.5rem;
  border-radius: ${radii.full};
  background: #f0fdf4;
  color: #16a34a;
  font-size: ${fontSizes.xs};
  font-weight: 800;
`;

export const BookButton = styled.button`
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: auto;
  padding: 0.425rem 0.85rem;
  min-height: 36px;
  border-radius: ${radii.full};
  background: #ea580c;
  color: #ffffff;
  font-family: ${fontFamily.body};
  font-size: 0.75rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(234, 88, 12, 0.25);
  transition: background 0.15s ease, transform 0.15s ease;

  @media (max-width: 420px) {
    padding: 0.375rem 0.725rem;
    font-size: 0.72rem;
  }

  &:hover {
    background: #c2410c;
    color: #ffffff;
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }
`;
