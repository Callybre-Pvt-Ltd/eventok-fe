import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';

export type StepState = 'done' | 'active' | 'upcoming';

export function stepState(position: number, current: number): StepState {
  if (position < current) return 'done';
  return position === current ? 'active' : 'upcoming';
}

export function wizardCopy({
  t,
  isEditing,
  isLive,
  isDraft,
  isSaved,
}: ServiceWizard) {
  return {
    heading: isEditing
      ? t('vendor.wizard_editTitle')
      : t('vendor.wizard_newTitle'),
    lead: isLive ? t('vendor.wizard_liveLead') : t('vendor.wizard_newLead'),
    savedTag: isSaved
      ? isDraft
        ? t('vendor.wizard_draftSaved')
        : t('vendor.wizard_allSaved')
      : null,
    finish: isDraft
      ? t('vendor.wizard_publish')
      : t('vendor.wizard_saveChanges'),
  };
}
