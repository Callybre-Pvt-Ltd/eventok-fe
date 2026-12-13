import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, media } from '@/theme';

export const Shell = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  width: 100%;
  background: var(--color-bg);
  color: var(--color-text);
  overflow-x: clip;
`;

export const Main = styled.main`
  flex: 1 1 auto;
  min-width: 0;
  width: 100%;
`;

export const VisualizeFab = styled(Link)`
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 45;
  max-width: calc(100vw - 2rem);
  display: none;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.95rem 0.55rem 0.6rem;
  border-radius: 14px;
  background: #1c1917;
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #ffffff;
  text-decoration: none;
  box-shadow: 0 10px 28px -4px rgba(28, 25, 23, 0.35);
  transition: transform 0.2s ease, border-color 0.2s ease;

  ${media.lg} {
    display: inline-flex;
  }

  &:hover {
    transform: translateY(-2px);
    border-color: #ea580c;
    color: #ffffff;
  }
`;

export const FabIconBox = styled.span`
  width: 2rem;
  height: 2rem;
  border-radius: 8px;
  background: #ea580c;
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

export const FabCopy = styled.span`
  display: flex;
  flex-direction: column;
  line-height: 1.15;
`;

export const FabEyebrow = styled.span`
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #a1a1aa;
`;

export const FabTitle = styled.span`
  font-family: ${fontFamily.display};
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
`;
