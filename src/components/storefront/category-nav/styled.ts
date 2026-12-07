import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontSizes, media, radii } from '@/theme';

export const NavBar = styled.nav`
  position: relative;
  width: 100%;
  background: #ffffff;
  border-bottom: 1px solid #f1f5f9;
  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
  overflow: visible;
  transition: background 0.25s ease, border-color 0.25s ease;
  z-index: 10;
`;

export const NavScroller = styled.div`
  display: flex;
  align-items: stretch;
  gap: 1.5rem;
  padding: 0 clamp(1rem, 3vw, 2.5rem);

  @media (max-width: 575px) {
    gap: 0.875rem;
    padding: 0 0.75rem;
  }
  max-width: 1400px;
  margin: 0 auto;
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.lg} {
    gap: 2rem;
  }
`;

export const NavGroup = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  &:hover > div {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
  }
`;

export const NavTrigger = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.875rem 0;

  @media (max-width: 575px) {
    padding: 0.625rem 0;
    min-height: 44px;
    font-size: 0.8125rem;
  }
  font-size: ${fontSizes.sm};
  font-weight: 700;
  white-space: nowrap;
  text-decoration: none;
  color: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-text)'};
  border-bottom: 2px solid
    ${({ $active }) => ($active ? 'var(--color-primary)' : 'transparent')};
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: var(--color-primary);
  }
`;

export const Flyout = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 30;
  min-width: 16rem;
  padding: 0.75rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px);
  transition: opacity 0.18s ease, transform 0.18s ease;
  display: grid;
  gap: 0.125rem;
`;

export const FlyoutLink = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.5rem 0.625rem;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
  text-decoration: none;

  &:hover {
    background: var(--color-primary-light);
    color: var(--color-primary);
  }
`;

export const FlyoutCount = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-muted);
`;
