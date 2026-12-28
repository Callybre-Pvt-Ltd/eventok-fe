import { CalendarDays, ListChecks, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Muted,
  PanelTitle,
  SidePanel,
} from '@/components/one-click-booking/shared/styled';
import { Foot, Icon, Step, Steps, StepTitle } from './styled';

const STEPS = [
  { Icon: CalendarDays, key: 'planner.howEvent' },
  { Icon: ListChecks, key: 'planner.howChoose' },
  { Icon: Send, key: 'planner.howSend' },
] as const;

/** Says in plain words what this page does, next to the first form. */
export function HowItWorks() {
  const { t } = useTranslation();

  return (
    <SidePanel>
      <PanelTitle>{t('planner.howTitle')}</PanelTitle>
      <Steps>
        {STEPS.map(({ Icon: StepIcon, key }) => (
          <Step key={key}>
            <Icon>
              <StepIcon size={18} aria-hidden="true" />
            </Icon>
            <div>
              <StepTitle>{t(key)}</StepTitle>
              <Muted>{t(`${key}Text`)}</Muted>
            </div>
          </Step>
        ))}
      </Steps>
      <Foot>{t('planner.howFree')}</Foot>
    </SidePanel>
  );
}
