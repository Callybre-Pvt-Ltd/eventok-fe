import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { brandColors, fontSizes, pageWidth, radii } from '@/theme';

export const PageContainer = styled.div`
  ${pageWidth}
  padding-block: 1rem;
`;

export const AccountNavBar = styled.nav`
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  padding-bottom: 0.75rem;
  border-bottom: 1px solid var(--color-border);
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const AccountTab = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 40px;
  padding: 0.45rem 0.9rem;
  border-radius: ${radii.full};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-surface)'};
  color: ${({ $active }) =>
    $active ? brandColors.white : 'var(--color-text)'};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: var(--color-primary);
    color: ${({ $active }) =>
      $active ? brandColors.white : 'var(--color-primary)'};
  }
`;
