import { useAutoScroll } from '@/hooks/use-auto-scroll';

export interface ChipGroupProps<T extends string> {
  /** Read out by screen readers as the name of the group. */
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** Lets chips run onto more lines instead of scrolling sideways. */
  wrap?: boolean;
  /** Automatically scrolls horizontally when chips overflow. Defaults to true when not wrapped. */
  autoScroll?: boolean;
}

export function useChipGroup(wrap: boolean, autoScroll = true) {
  return useAutoScroll<HTMLDivElement>(!wrap && autoScroll);
}
