import { css } from 'styled-components';
import { brandColors } from './brand';
import { fontFamily } from './fontFamily';
import { fontSizes } from './fontSizes';
import { media } from './breakpoints';
import { radii } from './spacing';

/**
 * One look for every hand-styled button, chip and card, matched to the Ant Design tokens in
 * App.tsx so both kinds of control sit together.
 */
const pressable = css`
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.15s ease, border-color 0.15s ease,
    color 0.15s ease, transform 0.1s ease;

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.5rem 1.25rem;
  border: 1px solid transparent;
  border-radius: ${radii.control};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
  ${pressable}
`;

export const primaryButton = css`
  ${buttonBase}
  background: var(--color-primary);
  color: ${brandColors.white};

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
    color: ${brandColors.white};
  }
`;

export const secondaryButton = css`
  ${buttonBase}
  border-color: var(--color-border-strong);
  background: var(--color-surface);
  color: var(--color-text);

  &:hover:not(:disabled) {
    border-color: var(--color-text-muted);
    background: var(--color-surface-warm);
    color: var(--color-text);
  }
`;

/** Sits inside cards and rows, next to a price or a title. */
export const smallButton = css`
  min-height: 36px;
  padding: 0.35rem 0.875rem;
  font-size: ${fontSizes.caption};
`;

export const textButton = css`
  ${pressable}
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.25rem;
  border: none;
  background: transparent;
  color: var(--color-primary-hover);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 600;

  &:hover:not(:disabled) {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

export const iconButton = css`
  ${pressable}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: ${radii.control};
  background: var(--color-surface);
  color: var(--color-text);

  &:hover:not(:disabled) {
    border-color: var(--color-text-muted);
    background: var(--color-surface-warm);
  }
`;

/** A shortcut in the top bar: an icon with its name, or the icon alone on a phone. */
export const headerAction = css`
  ${pressable}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-width: 40px;
  min-height: 40px;
  padding: 0 0.625rem;
  border: none;
  border-radius: ${radii.control};
  background: transparent;
  color: var(--color-text);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 700;
  white-space: nowrap;

  &:hover {
    background: var(--color-primary-light);
    color: var(--color-primary-hover);
  }
`;

/** A filter choice. The chosen one is tinted, so it never competes with the main button. */
export const chip = css<{ $active?: boolean }>`
  ${pressable}
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
  min-height: 36px;
  padding: 0.35rem 0.875rem;
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border-strong)'};
  border-radius: ${radii.control};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  color: ${({ $active }) =>
    $active ? 'var(--color-primary-dark)' : 'var(--color-text)'};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 600;
  white-space: nowrap;

  &:hover:not(:disabled) {
    border-color: ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-text-muted)'};
  }
`;

/** A short row of views where exactly one is on. */
export const segmentGroup = css`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  max-width: 100%;
  padding: 3px;
  border-radius: ${radii.control};
  background: var(--color-bg-alt);
  overflow-x: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.belowSm} {
    width: 100%;
  }
`;

export const segmentButton = css<{ $active: boolean }>`
  flex-shrink: 0;
  min-height: 34px;
  padding: 0.35rem 0.875rem;
  border: none;
  border-radius: ${radii.sm};
  background: ${({ $active }) =>
    $active ? 'var(--color-surface)' : 'transparent'};
  box-shadow: ${({ $active }) =>
    $active ? '0 1px 3px var(--color-shadow-subtle)' : 'none'};
  color: ${({ $active }) =>
    $active ? 'var(--color-text)' : 'var(--color-text-secondary)'};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.caption};
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;

  &:hover {
    color: var(--color-text);
  }
`;

export const cardSurface = css`
  border: 1px solid var(--color-border);
  border-radius: ${radii.lg};
  background: var(--color-surface);
`;

/** For cards that open something. */
export const cardHover = css`
  transition: border-color 0.18s ease, box-shadow 0.18s ease;

  &:hover {
    border-color: var(--color-border-strong);
    box-shadow: 0 10px 28px -12px var(--color-shadow-strong);
  }
`;
