import { CircleCheck, ListChecks, PackageCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { BookingMode } from '@/types/one-click-booking';
import { Grid, Mode, ModeExample, ModeText, ModeTitle } from './styled';

const MODES = [
  { mode: 'smart', Icon: PackageCheck, key: 'planner.modePackages' },
  { mode: 'custom', Icon: ListChecks, key: 'planner.modeServices' },
] as const;

interface ModePickerProps {
  value: BookingMode;
  onChange: (mode: BookingMode) => void;
}

export function ModePicker({ value, onChange }: ModePickerProps) {
  const { t } = useTranslation();

  return (
    <Grid role="group" aria-label={t('planner.modeQuestion')}>
      {MODES.map(({ mode, Icon, key }) => (
        <Mode
          key={mode}
          type="button"
          $active={value === mode}
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
        >
          <Icon size={24} aria-hidden="true" />
          <span>
            <ModeTitle>{t(key)}</ModeTitle>
            <ModeText>{t(`${key}Text`)}</ModeText>
            <ModeExample>{t(`${key}Example`)}</ModeExample>
          </span>
          {value === mode && <CircleCheck size={20} aria-hidden="true" />}
        </Mode>
      ))}
    </Grid>
  );
}
