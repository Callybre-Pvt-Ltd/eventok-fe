import { StepHeading, StepIntro, StepLead } from './styled';

export function WizardStepIntro({
  title,
  lead,
}: {
  title: string;
  lead: string;
}) {
  return (
    <StepIntro>
      <StepHeading>{title}</StepHeading>
      <StepLead>{lead}</StepLead>
    </StepIntro>
  );
}
