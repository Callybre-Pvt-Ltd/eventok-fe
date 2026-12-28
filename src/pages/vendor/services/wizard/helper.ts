import { useLocation } from 'react-router-dom';

/** Every navigation to the wizard starts it from a clean state. */
export function useServiceWizardPage() {
  const { key } = useLocation();
  return { wizardKey: key };
}
