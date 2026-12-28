import { useTranslation } from 'react-i18next';
import { useBookingSteps } from './helper';
import { Card, Heading, Number, Step, Steps, StepText } from './styled';

export function BookingSteps() {
  const { t } = useTranslation();
  const steps = useBookingSteps();

  return (
    <Card>
      <Heading>{t('storefront.stepsTitle')}</Heading>
      <Steps>
        {steps.map((step, index) => (
          <Step key={step.key}>
            <Number aria-hidden="true">{index + 1}</Number>
            <div>
              <strong>{step.title}</strong>
              <StepText>{step.text}</StepText>
            </div>
          </Step>
        ))}
      </Steps>
    </Card>
  );
}
