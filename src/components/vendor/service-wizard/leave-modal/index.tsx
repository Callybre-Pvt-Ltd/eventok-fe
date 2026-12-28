import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { FormModal } from '@/components/ui/form-modal';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { LeaveActions } from './styled';

export function LeaveModal({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();

  return (
    <FormModal
      open={wizard.leaving}
      onClose={wizard.keepEditing}
      title={t('vendor.wizard_leaveTitle')}
      footer={
        <LeaveActions>
          <Button onClick={wizard.keepEditing}>
            {t('vendor.wizard_keepEditing')}
          </Button>
          <Button danger loading={wizard.saving} onClick={wizard.discard}>
            {wizard.isEditing
              ? t('vendor.wizard_discardChanges')
              : t('vendor.wizard_deleteDraft')}
          </Button>
          <Button
            type="primary"
            loading={wizard.saving}
            onClick={wizard.saveAndExit}
          >
            {t('vendor.wizard_saveAndExit')}
          </Button>
        </LeaveActions>
      }
    >
      {wizard.isEditing
        ? t('vendor.wizard_leaveEditBody')
        : t('vendor.wizard_leaveNewBody')}
    </FormModal>
  );
}
