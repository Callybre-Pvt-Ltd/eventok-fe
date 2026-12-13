import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const Section = styled.section<{ $tint?: boolean; $dark?: boolean }>`
  width: 100%;
  padding: 2rem clamp(1rem, 3vw, 2.5rem);
  background: ${({ $tint, $dark }) =>
    $dark ? '#1c1917' : $tint ? '#f3ece2' : '#faf7f2'};
  color: var(--color-text);
  transition: background 0.25s ease, color 0.25s ease;

  ${media.md} {
    padding: 2.5rem clamp(1.25rem, 3vw, 2.5rem);
  }

  ${media.lg} {
    padding: 2.75rem clamp(1.5rem, 3vw, 2.5rem);
  }
`;

export const SectionInner = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
`;

export const SectionHead = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
`;

export const Eyebrow = styled.span<{ $onDark?: boolean }>`
  display: inline-flex;
  align-items: center;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
`;

export const SectionTitle = styled.h2<{ $onDark?: boolean }>`
  font-family: ${fontFamily.display};
  font-size: clamp(1.625rem, 3.4vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  margin-top: 0.25rem;
  color: var(--color-text);
`;

export const SectionSubtitle = styled.p<{ $onDark?: boolean }>`
  margin-top: 0.35rem;
  max-width: 44rem;
  font-size: ${fontSizes.md};
  font-weight: 500;
  color: var(--color-text-secondary);
`;

export const PillLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.75rem;
  border-radius: ${radii.full};
  background: var(--color-primary);
  color: #ffffff;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: background 0.2s ease, transform 0.2s ease;

  &:hover {
    background: var(--color-primary-hover);
    transform: translateY(-1px);
  }
`;

export const OutlinePill = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.5rem;
  border-radius: ${radii.full};
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.sm};
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

export const RailControls = styled.div`
  display: flex;
  gap: 0.5rem;
`;

export const RoundButton = styled.button`
  width: 2.5rem;
  height: 2.5rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${radii.full};
  border: 1px solid #fed7aa;
  background: #ffffff;
  color: #ea580c;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease,
    transform 0.15s ease;

  ${media.belowSm} {
    width: 2.2rem;
    height: 2.2rem;
  }

  &:hover:not(:disabled) {
    background: #ea580c;
    border-color: #ea580c;
    color: #ffffff;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const Rail = styled.div`
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 0.75rem;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    scroll-snap-align: start;
    flex: 0 0 auto;
  }
`;

export const TabRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  overflow-x: auto;
  border-bottom: 1px solid #e8e1d5;
  margin-bottom: 1.25rem;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const TabItem = styled.button<{ $active: boolean }>`
  position: relative;
  padding: 0.625rem 0.125rem;
  border: none;
  border-bottom: 2px solid
    ${({ $active }) => ($active ? '#ea580c' : 'transparent')};
  border-radius: 0;
  background: transparent;
  color: ${({ $active }) => ($active ? '#c2410c' : '#57534e')};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: ${({ $active }) => ($active ? '#c2410c' : '#1c1917')};
  }
`;
