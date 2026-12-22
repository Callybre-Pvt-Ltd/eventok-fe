import { Select } from 'antd';
import { MapPin } from 'lucide-react';
import { useCitySelect, type CitySelectProps } from './helper';

/** Every Indian city in one searchable list. Use it wherever a form asks for a city. */
export function CitySelect(props: CitySelectProps) {
  const city = useCitySelect(props);

  return (
    <Select
      id={props.id}
      size={props.size}
      value={props.value || undefined}
      onChange={city.change}
      options={city.options}
      showSearch={{ filterOption: false, onSearch: city.setSearch }}
      labelRender={() => city.label}
      loading={city.isLoading}
      status={props.status}
      placeholder={props.placeholder ?? city.placeholder}
      prefix={<MapPin size={16} aria-hidden="true" />}
      allowClear
    />
  );
}
