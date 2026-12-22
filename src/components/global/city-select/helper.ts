import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useIndiaLocations } from '@/hooks/locations/use-india-locations';
import { searchCities, type CityOption } from '@/utils/locations/city-options';

export interface CitySelectProps {
  id?: string;
  value?: string;
  /** The state comes along when the city is on our list, so a state field can fill itself. */
  onChange?: (city: string, state?: string) => void;
  status?: '' | 'error';
  placeholder?: string;
  size?: 'large';
}

const find = (groups: CityOption[][], value: string) =>
  groups.flat().find(option => option.value === value);

export function useCitySelect({ value, onChange }: CitySelectProps) {
  const { t } = useTranslation();
  const { popular, others, isLoading } = useIndiaLocations();
  const [search, setSearch] = useState('');
  const typed = search.trim();

  const options = useMemo(() => {
    const groups = [
      { label: t('common.cityPopular'), options: searchCities(typed, popular) },
      { label: t('common.cityAll'), options: searchCities(typed, others) },
    ];
    const known = [...popular, ...others].some(
      option => option.value.toLowerCase() === typed.toLowerCase(),
    );
    // Small towns and villages may not be listed. The typed name is still a valid answer.
    if (typed.length > 1 && !known) {
      groups.push({
        label: t('common.cityNotListed'),
        options: [
          {
            value: typed,
            label: t('common.cityUseTyped', { city: typed }),
            state: '',
            rank: 0,
          },
        ],
      });
    }
    return groups.filter(group => group.options.length > 0);
  }, [others, popular, t, typed]);

  return {
    options,
    isLoading,
    setSearch,
    label: value ? find([popular, others], value)?.label ?? value : undefined,
    placeholder: t('common.cityPlaceholder'),
    change: (city?: string) => {
      setSearch('');
      onChange?.(
        city ?? '',
        city ? find([popular, others], city)?.state : undefined,
      );
    },
  };
}
