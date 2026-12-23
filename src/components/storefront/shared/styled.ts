import styled from 'styled-components';
import { Link } from 'react-router-dom';
import {
  fontFamily,
  fontSizes,
  iconButton,
  media,
  primaryButton,
  secondaryButton,
  textButton,
} from '@/theme';

export const Section = styled.section<{ $tint?: boolean }>`
  width: 100%;
  padding: 2rem clamp(1rem, 3vw, 2.5rem);
  background: ${({ $tint }) =>
    $tint ? 'var(--color-bg-alt)' : 'var(--color-bg)'};
  color: var(--color-text);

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
  margin: 0;
  font-size: clamp(1.35rem, 2.5vw, 1.8rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.2;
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
  ${primaryButton}
`;

export const OutlinePill = styled(Link)`
  ${secondaryButton}
`;

export const RailControls = styled.div`
  display: none;
  gap: 0.5rem;

  ${media.md} {
    display: flex;
  }
`;

export const RoundButton = styled.button`
  ${iconButton}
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
  border-bottom: 1px solid var(--color-border);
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
    ${({ $active }) => ($active ? 'var(--color-primary)' : 'transparent')};
  border-radius: 0;
  background: transparent;
  color: ${({ $active }) =>
    $active ? 'var(--color-primary-hover)' : 'var(--color-text-secondary)'};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: ${({ $active }) => ($active ? 700 : 600)};
  cursor: pointer;
  white-space: nowrap;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: ${({ $active }) =>
      $active ? 'var(--color-primary-hover)' : 'var(--color-text)'};
  }
`;

export const TextLink = styled(Link)`
  ${textButton}
`;
