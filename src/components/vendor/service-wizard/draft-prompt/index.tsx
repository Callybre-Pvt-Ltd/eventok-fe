import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { WizardStepIntro } from '../step-intro';
import { PromptActions } from './styled';

interface DraftPromptProps {
  title: string;
  onContinue: () => void;
  onStartNew: () => void;
}

export function DraftPrompt({
  title,
  onContinue,
  onStartNew,
}: DraftPromptProps) {
  const { t } = useTranslation();

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_draftFoundTitle')}
        lead={t('vendor.wizard_draftFoundBody', {
          title: title || t('vendor.wizard_untitled'),
        })}
      />
      <PromptActions>
        <Button type="primary" size="large" onClick={onContinue}>
          {t('vendor.wizard_continueDraft')}
        </Button>
        <Button size="large" onClick={onStartNew}>
          {t('vendor.wizard_startNew')}
        </Button>
      </PromptActions>
    </>
  );
}
