import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  fontFamily,
  fontSizes,
  iconButton,
  media,
  primaryButton,
  radii,
} from '@/theme';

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
    gap: 1.5rem;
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
  ${iconButton}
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
  ${primaryButton}
  min-height: 40px;
`;

export const LoginLabel = styled.span`
  display: none;

  ${media.md} {
    display: inline;
  }
`;
