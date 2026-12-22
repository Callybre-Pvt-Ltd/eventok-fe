import type { ReactNode } from 'react';
import { ErrorMessage, FieldLabel, FieldWrap, Optional } from './styled';

interface FormFieldProps {
  label: string;
  /** Id of the control inside, so the label focuses it. */
  htmlFor: string;
  error?: string;
  optionalLabel?: string;
  children: ReactNode;
}

export function FormField({
  label,
  htmlFor,
  error,
  optionalLabel,
  children,
}: FormFieldProps) {
  return (
    <FieldWrap data-field-error={Boolean(error)}>
      <FieldLabel htmlFor={htmlFor}>
        {label}
        {optionalLabel && <Optional>{optionalLabel}</Optional>}
      </FieldLabel>
      {children}
      {error && <ErrorMessage role="alert">{error}</ErrorMessage>}
    </FieldWrap>
  );
}
