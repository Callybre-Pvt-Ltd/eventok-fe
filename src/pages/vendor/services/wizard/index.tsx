import { ServiceWizardShell } from '@/components/vendor/service-wizard/shell';
import { useServiceWizardPage } from './helper';

export default function ServiceWizardPage() {
  const { wizardKey } = useServiceWizardPage();
  return <ServiceWizardShell key={wizardKey} />;
}
