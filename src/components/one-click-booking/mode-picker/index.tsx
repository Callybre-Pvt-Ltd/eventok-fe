import { PackageCheck, SlidersHorizontal } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { BookingMode } from '@/types/one-click-booking';
import { Grid, Mode, ModeText, ModeTitle } from './styled';

const MODES = [
  {
    mode: 'smart',
    Icon: PackageCheck,
    titleKey: 'planner.modePackages',
    textKey: 'planner.modePackagesText',
  },
  {
    mode: 'custom',
    Icon: SlidersHorizontal,
    titleKey: 'planner.modeServices',
    textKey: 'planner.modeServicesText',
  },
] as const;

interface ModePickerProps {
  value: BookingMode;
  onChange: (mode: BookingMode) => void;
}

export function ModePicker({ value, onChange }: ModePickerProps) {
  const { t } = useTranslation();

  return (
    <Grid>
      {MODES.map(({ mode, Icon, titleKey, textKey }) => (
        <Mode
          key={mode}
          type="button"
          $active={value === mode}
          aria-pressed={value === mode}
          onClick={() => onChange(mode)}
        >
          <Icon size={22} aria-hidden="true" />
          <span>
            <ModeTitle>{t(titleKey)}</ModeTitle>
            <ModeText>{t(textKey)}</ModeText>
          </span>
        </Mode>
      ))}
    </Grid>
  );
}
