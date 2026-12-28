import { Button } from 'antd';
import { Check, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { useServicePhotos } from '@/hooks/vendor/use-service-photos';
import {
  TOTAL_STEPS,
  useServiceWizard,
  WIZARD_STEPS,
} from '@/hooks/vendor/use-service-wizard';
import { AddonsStep } from '../addons-step';
import { BasicsStep } from '../basics-step';
import { DraftPrompt } from '../draft-prompt';
import { IncludedStep } from '../included-step';
import { LeaveModal } from '../leave-modal';
import { PhotosStep } from '../photos-step';
import { PoliciesStep } from '../policies-step';
import { PricingStep } from '../pricing-step';
import { ReviewStep } from '../review-step';
import { stepState, wizardCopy } from './helper';
import {
  DraftSavedTag,
  FooterActions,
  FooterBar,
  Heading,
  Lead,
  MobileProgressFill,
  MobileProgressTrack,
  MobileStepHeader,
  MobileStepLabel,
  Shell,
  StepBody,
  StepDot,
  StepItem,
  StepRail,
  TopBar,
  TopBarActions,
  TopBarLeft,
} from './styled';

export function ServiceWizardShell() {
  const { t } = useTranslation();
  const wizard = useServiceWizard();
  const gallery = useServicePhotos(wizard.serviceId);
  const { step } = wizard;
  const copy = wizardCopy(wizard);

  if (wizard.loadState === 'loading') return <LoadingState />;
  if (wizard.loadState === 'failed') {
    return (
      <ErrorState
        message={t('vendor.wizard_loadFailed')}
        onRetry={wizard.retryLoad}
      />
    );
  }
  if (wizard.pendingDraft) {
    return (
      <Shell>
        <StepBody>
          <DraftPrompt
            title={wizard.pendingDraft.draft.values.title}
            onContinue={wizard.continueDraft}
            onStartNew={wizard.startNew}
          />
        </StepBody>
      </Shell>
    );
  }

  return (
    <Shell>
      {!wizard.published && (
        <>
          <TopBar>
            <TopBarLeft>
              <Heading>{copy.heading}</Heading>
              <Lead>{copy.lead}</Lead>
            </TopBarLeft>
            <TopBarActions>
              {copy.savedTag && <DraftSavedTag>{copy.savedTag}</DraftSavedTag>}
              <Button loading={wizard.saving} onClick={wizard.saveAndExit}>
                {t('vendor.wizard_saveAndExit')}
              </Button>
              <Button
                type="text"
                icon={<X size={16} />}
                onClick={wizard.requestClose}
                aria-label={t('vendor.wizard_close')}
              />
            </TopBarActions>
          </TopBar>

          <StepRail>
            {WIZARD_STEPS.map((name, index) => {
              const position = index + 1;
              const state = stepState(position, step);
              const reachable = position <= wizard.maxUnlocked;
              return (
                <li key={name}>
                  <StepItem
                    type="button"
                    $state={state}
                    $clickable={reachable}
                    disabled={!reachable}
                    aria-current={state === 'active' ? 'step' : undefined}
                    onClick={() => void wizard.goTo(position)}
                  >
                    <StepDot $state={state}>
                      {state === 'done' ? <Check size={11} /> : position}
                    </StepDot>
                    {t(`vendor.wizard_step_${name}`)}
                  </StepItem>
                </li>
              );
            })}
          </StepRail>

          <MobileStepHeader>
            <MobileStepLabel>
              {t('vendor.wizard_stepOf', {
                step,
                total: TOTAL_STEPS,
                name: t(`vendor.wizard_step_${WIZARD_STEPS[step - 1]}`),
              })}
            </MobileStepLabel>
            <MobileProgressTrack>
              <MobileProgressFill $percent={(step / TOTAL_STEPS) * 100} />
            </MobileProgressTrack>
          </MobileStepHeader>
        </>
      )}

      <StepBody>
        {step === 1 && <BasicsStep wizard={wizard} />}
        {step === 2 && <PricingStep wizard={wizard} />}
        {step === 3 && <IncludedStep wizard={wizard} />}
        {step === 4 && <AddonsStep wizard={wizard} />}
        {step === 5 && <PhotosStep gallery={gallery} />}
        {step === 6 && <PoliciesStep wizard={wizard} />}
        {step === 7 && <ReviewStep wizard={wizard} gallery={gallery} />}
      </StepBody>

      <FooterBar>
        {wizard.published ? (
          <>
            <Button size="large" onClick={wizard.exit}>
              {t('vendor.manageServices')}
            </Button>
            <Button type="primary" size="large" onClick={wizard.createAnother}>
              {t('vendor.wizard_createAnother')}
            </Button>
          </>
        ) : (
          <>
            <Button
              size="large"
              disabled={step === 1 || wizard.saving}
              onClick={wizard.goBack}
            >
              {t('common.back')}
            </Button>
            <FooterActions>
              {step === TOTAL_STEPS ? (
                <Button
                  type="primary"
                  size="large"
                  loading={wizard.saving}
                  onClick={wizard.finish}
                >
                  {copy.finish}
                </Button>
              ) : (
                <Button
                  type="primary"
                  size="large"
                  loading={wizard.saving}
                  disabled={!wizard.canContinue}
                  onClick={() => void wizard.goNext()}
                >
                  {wizard.isLive
                    ? t('vendor.wizard_saveAndContinue')
                    : t('vendor.wizard_continue')}
                </Button>
              )}
            </FooterActions>
          </>
        )}
      </FooterBar>

      <LeaveModal wizard={wizard} />
    </Shell>
  );
}
