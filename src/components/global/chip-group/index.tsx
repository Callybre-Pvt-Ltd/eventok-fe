import { useChipGroup, type ChipGroupProps } from './helper';
import { Chip, ChipRow } from './styled';

/** Pick exactly one of a few short choices. Use `FilterSelect` for longer lists. */
export function ChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  wrap = false,
  autoScroll = true,
}: ChipGroupProps<T>) {
  const rowRef = useChipGroup(wrap, autoScroll);

  return (
    <ChipRow ref={rowRef} role="group" aria-label={label} $wrap={wrap}>
      {options.map(option => (
        <Chip
          key={option.value}
          type="button"
          $active={option.value === value}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Chip>
      ))}
    </ChipRow>
  );
}
