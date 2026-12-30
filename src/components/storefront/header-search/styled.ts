import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii, shadows } from '@/theme';
import { brandColors } from '@/theme/brand';

export const Wrap = styled.div`
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  max-width: 42rem;
  margin-inline: auto;

  ${media.belowSm} {
    order: 3;
    flex: 1 0 100%;
    width: 100%;
    max-width: 100%;
  }

  ${media.lg} {
    max-width: none;
  }
`;

export const Form = styled.form`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.2rem 0.2rem 0.2rem 0.85rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:focus-within {
    border-color: var(--color-primary);
    background: var(--color-surface);
  }

  ${media.belowSm} {
    min-height: 36px;
    gap: 0.35rem;
    padding: 0.15rem 0.2rem 0.15rem 0.65rem;
    border-radius: 10px;
  }
`;

export const LeadIcon = styled.span`
  display: inline-flex;
  color: var(--color-text-muted);
  flex: 0 0 auto;
`;

export const Input = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  min-height: 36px;
  border: none;
  outline: none;
  background: transparent;
  appearance: none;

  &::-webkit-search-cancel-button {
    display: none;
  }

  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);

  &::placeholder {
    color: var(--color-text-muted);
    font-size: ${fontSizes.caption};
    font-weight: 500;
  }

  ${media.belowSm} {
    min-height: 30px;
    font-size: ${fontSizes.sm};

    &::placeholder {
      font-size: ${fontSizes.xs};
    }
  }
`;

export const Submit = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  flex: 0 0 auto;
  border: none;
  border-radius: 9px;
  background: var(--color-primary);
  color: ${brandColors.white};
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;

  ${media.belowSm} {
    width: 1.9rem;
    height: 1.9rem;
    border-radius: 8px;
  }

  &:hover {
    background: var(--color-primary-hover);
  }

  &:active {
    transform: scale(0.95);
  }
`;

export const Panel = styled.div`
  position: absolute;
  inset: calc(100% + 0.375rem) 0 auto;
  z-index: 60;
  display: grid;
  gap: 0.5rem;
  max-height: min(28rem, 65dvh);
  padding: 0.5rem;
  overflow-y: auto;
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  background: var(--color-surface);
  box-shadow: ${shadows.lg};
`;

export const Group = styled.div`
  display: grid;
`;

export const GroupTitle = styled.span`
  padding: 0.375rem 0.75rem;
  font-size: ${fontSizes.xs};
  font-weight: 600;
  color: var(--color-text-muted);
`;

export const Option = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 44px;
  padding: 0.5rem 0.75rem;
  border-radius: ${radii.sm};
  background: ${({ $active }) =>
    $active ? 'var(--color-surface-warm)' : 'transparent'};
  font-size: ${fontSizes.sm};
  font-weight: 500;
  line-height: 1.35;
  color: var(--color-text);

  svg {
    flex-shrink: 0;
    color: var(--color-text-muted);
  }

  &:hover {
    background: var(--color-surface-warm);
  }
`;
