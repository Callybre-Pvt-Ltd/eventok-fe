import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { useIndiaLocations } from '@/hooks/locations/use-india-locations';

interface StateSelectProps {
  id?: string;
  value?: string;
  onChange?: (state?: string) => void;
}

export function StateSelect({ id, value, onChange }: StateSelectProps) {
  const { t } = useTranslation();
  const { states, isLoading } = useIndiaLocations();

  return (
    <Select
      id={id}
      value={value || undefined}
      onChange={onChange}
      options={states}
      showSearch={{ optionFilterProp: 'label' }}
      loading={isLoading}
      placeholder={t('onboarding.statePlaceholder')}
      allowClear
    />
  );
}
