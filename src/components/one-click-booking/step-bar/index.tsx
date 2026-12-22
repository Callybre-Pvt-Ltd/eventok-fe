import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { WizardStep } from '@/types/one-click-booking';
import { StepButton, StepNumber, Steps } from './styled';

const STEPS = [
  { step: 1, labelKey: 'planner.stepServices' },
  { step: 2, labelKey: 'planner.stepDetails' },
  { step: 3, labelKey: 'planner.stepReview' },
] as const;

interface StepBarProps {
  current: WizardStep;
  canOpen: (step: WizardStep) => boolean;
  onOpen: (step: WizardStep) => void;
}

export function StepBar({ current, canOpen, onOpen }: StepBarProps) {
  const { t } = useTranslation();

  return (
    <Steps>
      {STEPS.map(({ step, labelKey }) => (
        <li key={step}>
          <StepButton
            type="button"
            $active={current === step}
            aria-current={current === step ? 'step' : undefined}
            disabled={current !== step && !canOpen(step)}
            onClick={() => onOpen(step)}
          >
            <StepNumber $on={current >= step}>
              {current > step ? <Check size={14} aria-hidden="true" /> : step}
            </StepNumber>
            {t(labelKey)}
          </StepButton>
        </li>
      ))}
    </Steps>
  );
}
