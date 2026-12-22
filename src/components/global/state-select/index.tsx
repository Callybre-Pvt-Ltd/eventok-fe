import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { matchState, STATE_OPTIONS, type StateSelectProps } from './helper';

export function StateSelect({
  id,
  value,
  onChange,
  size,
  status,
}: StateSelectProps) {
  const { t } = useTranslation();

  return (
    <Select
      id={id}
      size={size}
      status={status}
      value={matchState(value)}
      onChange={onChange}
      options={STATE_OPTIONS}
      showSearch={{ optionFilterProp: 'label' }}
      placeholder={t('onboarding.statePlaceholder')}
    />
  );
}
