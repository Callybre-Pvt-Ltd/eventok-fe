import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const HeaderRoot = styled.header`
  position: sticky;
  top: 0;
  z-index: 40;
  width: 100%;
  background: #ffffff;
`;

export const TopAnnouncementBar = styled.div`
  display: none;
`;

export const MainBarOuter = styled.div`
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid #e8e1d5;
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
  color: #1c1917;

  ${media.belowSm} {
    flex-wrap: wrap;
    row-gap: 0.5rem;
    column-gap: 0.5rem;
    padding: 0.5rem 0.75rem 0.625rem;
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
  color: #1c1917;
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
  border: 1px solid #e8e1d5;
  background: #faf7f2;
  color: #1c1917;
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
    border-color: #ea580c;
    background: #fff7ed;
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
  background: #faf7f2;
  border: 1px solid #e8e1d5;
  border-radius: 10px;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:focus-within {
    border-color: #ea580c;
    background: #ffffff;
  }

  ${media.belowSm} {
    order: 3;
    flex: 1 0 100%;
    width: 100%;
    max-width: 100%;
    min-height: 36px;
    gap: 0.35rem;
    padding: 0.15rem 0.2rem 0.15rem 0.65rem;
    border-radius: 10px;
  }
`;

export const SearchIcon = styled.span`
  display: inline-flex;
  color: #8c827a;
  flex: 0 0 auto;
`;

export const SearchInput = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 36px;
  border: none;
  outline: none;
  background: transparent;
  font-family: ${fontFamily.body};
  font-size: 0.875rem;
  font-weight: 600;
  color: #1c1917;

  ${media.belowSm} {
    min-height: 30px;
    font-size: 0.8125rem;
  }

  &::placeholder {
    color: #8c827a;
    font-weight: 500;
  }
`;

export const SearchSubmit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  flex: 0 0 auto;
  border: none;
  border-radius: 9px;
  background: #ea580c;
  color: #ffffff;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;

  ${media.belowSm} {
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 8px;
  }

  &:hover {
    background: #c2410c;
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
  font-weight: 700;
  color: #1c1917;
  text-decoration: none;
  white-space: nowrap;

  ${media.xl} {
    display: inline;
  }

  &:hover {
    color: #ea580c;
  }
`;

export const VendorButton = styled.button`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0 0.25rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: #1c1917;
  white-space: nowrap;

  ${media.xl} {
    display: inline;
  }

  &:hover {
    color: #ea580c;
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
  border: 1px solid #e8e1d5;
  border-radius: 10px;
  background: #faf7f2;
  color: #1c1917;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.15s ease,
    border-color 0.15s ease, color 0.15s ease;

  ${media.belowSm} {
    min-width: 34px;
    min-height: 34px;
    border-radius: 8px;
  }

  &:hover {
    background: #ea580c;
    border-color: #ea580c;
    color: #ffffff;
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
  color: #1c1917;
  text-decoration: none;
  transition: background 0.15s ease, transform 0.15s ease, color 0.15s ease;

  ${media.belowSm} {
    min-width: 34px;
    min-height: 34px;
  }

  &:hover {
    background: #fff7ed;
    color: #ea580c;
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
  background: #ea580c;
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
  background: #ea580c;
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  box-shadow: 0 4px 12px rgba(234, 88, 12, 0.25);
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    background: #c2410c;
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
  border: 1px solid ${({ $active }) => ($active ? '#ea580c' : '#e8e1d5')};
  background: ${({ $active }) => ($active ? '#fff7ed' : '#ffffff')};
  color: ${({ $active }) => ($active ? '#c2410c' : '#1c1917')};
  font-family: ${fontFamily.body};
  font-size: 0.8125rem;
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: #ea580c;
    color: #c2410c;
    background: #fff7ed;
  }
`;
