export interface ChipGroupProps<T extends string> {
  /** Read out by screen readers as the name of the group. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Lets chips run onto more lines instead of scrolling sideways. */
  wrap?: boolean;
}
