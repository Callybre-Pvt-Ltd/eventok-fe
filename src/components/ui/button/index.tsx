import { useButton, type ButtonSize, type ButtonVariant } from './helper';
import { Spinner, StyledButton } from './styled';

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  disabled,
  type = 'button',
  onClick,
}: ButtonProps) {
  const { isDisabled, handleClick } = useButton({
    loading,
    disabled,
    onClick,
  });

  return (
    <StyledButton
      type={type}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onClick={handleClick}
    >
      {loading ? <Spinner aria-hidden="true" /> : null}
      {children}
    </StyledButton>
  );
}
