import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const HeaderRoot = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  background: #09090b;
`;

export const TopAnnouncementBar = styled.div`
  display: none;
`;

export const MainBarOuter = styled.div`
  width: 100%;
  background: #09090b;
  border-bottom: 1px solid #1f1f23;
`;

export const MainBar = styled.div`
  position: relative;
  z-index: 20;
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 1rem;
  color: #ffffff;

  ${media.belowSm} {
    gap: 0.45rem;
    padding: 0.5rem 0.625rem;
  }

  ${media.lg} {
    gap: 1.125rem;
    padding: 0.7rem clamp(1.25rem, 3vw, 2.5rem);
  }
`;

export const Brand = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  flex: 0 0 auto;
`;

export const BrandMark = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 0;
`;

export const BrandWord = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.lg};
  font-weight: 800;
  letter-spacing: 0.04em;
  color: #ffffff;
  display: none;

  ${media.md} {
    display: inline;
  }
`;

export const LocationChip = styled.button`
  display: none;
  align-items: center;
  gap: 0.4rem;
  padding: 0.475rem 0.85rem;
  border-radius: 10px;
  border: 1px solid #27272a;
  background: #141418;
  color: #f4f4f5;
  font-family: ${fontFamily.body};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.2s ease, background 0.2s ease;

  ${media.lg} {
    display: inline-flex;
  }

  &:hover {
    border-color: #e11d62;
    background: #1c1c22;
  }
`;

export const SearchForm = styled.form`
  flex: 1 1 auto;
  min-width: 0;
  max-width: 34rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.2rem 0.2rem 0.2rem 0.85rem;
  background: #141418;
  border: 1px solid #27272a;
  border-radius: 10px;
  transition: border-color 0.2s ease;

  &:focus-within {
    border-color: #e11d62;
  }

  ${media.belowSm} {
    gap: 0.25rem;
    padding: 0.2rem 0.2rem 0.2rem 0.65rem;
  }
`;

export const SearchIcon = styled.span`
  display: inline-flex;
  color: #71717a;
  flex: 0 0 auto;

  @media (max-width: 420px) {
    display: none;
  }
`;

export const SearchInput = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: ${fontFamily.body};
  font-size: 0.84rem;
  font-weight: 500;
  color: #ffffff;

  &::placeholder {
    color: #71717a;
    font-weight: 500;
  }
`;

export const SearchSubmit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.2rem;
  height: 2.2rem;
  flex: 0 0 auto;
  border: none;
  border-radius: 8px;
  background: #e11d62;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;

  @media (max-width: 420px) {
    width: 1.95rem;
    height: 1.95rem;
  }

  &:hover {
    background: #be185d;
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
  flex: 0 0 auto;

  ${media.belowSm} {
    gap: 0.125rem;
  }
`;

export const VendorLink = styled(Link)`
  display: none;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: #f4f4f5;
  text-decoration: none;
  white-space: nowrap;

  ${media.xl} {
    display: inline;
  }

  &:hover {
    color: #f472b6;
  }
`;

export const VendorButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0 0.25rem;
  font-size: 0.84rem;
  font-weight: 600;
  color: #f4f4f5;
  white-space: nowrap;

  ${media.xl} {
    display: inline;
  }

  &:hover {
    color: #f472b6;
  }
`;

export const MobileOnly = styled.div`
  display: inline-flex;

  ${media.lg} {
    display: none;
  }
`;

export const DesktopOnly = styled.div`
  display: none;

  ${media.lg} {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

export const MenuButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  border: 1px solid #27272a;
  border-radius: 10px;
  background: #141418;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease,
    border-color 0.15s ease;

  &:hover {
    background: #e11d62;
    border-color: #e11d62;
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const IconLink = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 40px;
  min-height: 40px;
  border-radius: ${radii.full};
  color: #f4f4f5;
  text-decoration: none;
  transition: background 0.15s ease, transform 0.15s ease, color 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #f472b6;
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Badge = styled.span`
  position: absolute;
  top: 0.2rem;
  right: 0.2rem;
  min-width: 1.05rem;
  height: 1.05rem;
  padding: 0 0.25rem;

  ${media.belowLg} {
    top: 0.15rem;
    right: 0.1rem;
    min-width: 0.85rem;
    height: 0.85rem;
    padding: 0 0.15rem;
    font-size: 0.5rem;
    line-height: 1;
  }
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${radii.full};
  background: #e11d62;
  color: #ffffff;
  font-size: 0.625rem;
  font-weight: 800;
`;

export const LoginButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.525rem 1.15rem;
  border-radius: ${radii.full};
  background: #e11d62;
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(225, 29, 98, 0.32);
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    background: #be185d;
    color: #ffffff;
    transform: translateY(-1px);
  }
`;

export const LoginLabel = styled.span`
  display: none;

  ${media.md} {
    display: inline;
  }
`;

export const CityGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
  margin-top: 0.875rem;

  ${media.sm} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const CityOptionBtn = styled.button<{ $active?: boolean }>`
  padding: 0.625rem 0.75rem;
  border-radius: 10px;
  border: 1px solid ${({ $active }) => ($active ? '#e11d62' : '#e5e7eb')};
  background: ${({ $active }) => ($active ? '#fdf2f8' : '#ffffff')};
  color: ${({ $active }) => ($active ? '#be185d' : '#111827')};
  font-family: ${fontFamily.body};
  font-size: 0.8125rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: #e11d62;
    color: #be185d;
    background: #fdf2f8;
  }
`;
