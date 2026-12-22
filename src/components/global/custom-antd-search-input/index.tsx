import { Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SearchIcon, StyledSearchInput } from './styled';

interface CustomAntdSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function CustomAntdSearchInput({
  value,
  onChange,
  placeholder,
}: CustomAntdSearchInputProps) {
  const { t } = useTranslation();
  const label = placeholder ?? t('common.search');

  return (
    <StyledSearchInput
      value={value}
      onChange={event => onChange(event.target.value)}
      placeholder={label}
      aria-label={label}
      prefix={
        <SearchIcon>
          <Search size={17} aria-hidden="true" />
        </SearchIcon>
      }
      allowClear
    />
  );
}
