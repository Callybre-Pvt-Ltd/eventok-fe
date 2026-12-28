import type { ReactNode } from 'react';

export interface FilterSelectProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: { value: T; label: string }[];
  /** Read out by screen readers; the select has no visible label. */
  label: string;
  /** Shown before the value, such as "Sort by". */
  prefix?: ReactNode;
  searchable?: boolean;
}
