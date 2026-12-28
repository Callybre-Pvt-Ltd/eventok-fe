import styled, { css, keyframes } from 'styled-components';
import { primaryButton, secondaryButton, smallButton } from '@/theme';
import type { ButtonSize, ButtonVariant } from './helper';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const VARIANTS = {
  primary: primaryButton,
  secondary: css`
    ${secondaryButton}
    border-color: transparent;
    background: var(--color-primary-light);
    color: var(--color-primary-dark);
  `,
  outline: secondaryButton,
  ghost: css`
    ${secondaryButton}
    border-color: transparent;
    background: transparent;
    color: var(--color-text-secondary);
  `,
};

const SIZES = {
  sm: smallButton,
  md: css`
    min-height: 42px;
  `,
  lg: css`
    min-height: 48px;
    padding-inline: 1.75rem;
  `,
};

export const StyledButton = styled.button<{
  $variant: ButtonVariant;
  $size: ButtonSize;
  $fullWidth?: boolean;
}>`
  ${({ $variant }) => VARIANTS[$variant]}
  ${({ $size }) => SIZES[$size]}
  width: ${({ $fullWidth }) => ($fullWidth ? '100%' : 'auto')};
`;

export const Spinner = styled.span`
  width: 1rem;
  height: 1rem;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: ${spin} 0.7s linear infinite;
`;
