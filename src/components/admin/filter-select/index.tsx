import { Select } from 'antd';
import type { FilterSelectProps } from './helper';
import { SelectWrap } from './styled';

export function FilterSelect<T extends string>({
  value,
  onChange,
  options,
  label,
  searchable = false,
}: FilterSelectProps<T>) {
  return (
    <SelectWrap>
      <Select<T>
        value={value}
        onChange={onChange}
        options={options}
        aria-label={label}
        size="large"
        showSearch={searchable ? { optionFilterProp: 'label' } : false}
      />
    </SelectWrap>
  );
}
