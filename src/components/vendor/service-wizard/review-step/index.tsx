import { Alert, Button } from 'antd';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PriceBreakdown } from '@/components/vendor/price-breakdown';
import type { ServicePhotos } from '@/hooks/vendor/use-service-photos';
import {
  WIZARD_STEPS,
  type ServiceWizard,
} from '@/hooks/vendor/use-service-wizard';
import { WizardStepIntro } from '../step-intro';
import { describeReview } from './helper';
import {
  ReviewBlock,
  ReviewCover,
  ReviewGallery,
  ReviewHeadline,
  ReviewImg,
  ReviewLabel,
  ReviewPreviewWrap,
  ReviewValue,
  SuccessIcon,
  SuccessWrap,
} from './styled';

interface ReviewStepProps {
  wizard: ServiceWizard;
  gallery: ServicePhotos;
}

const PHOTOS_STEP = WIZARD_STEPS.indexOf('photos') + 1;

export function ReviewStep({ wizard, gallery }: ReviewStepProps) {
  const { t } = useTranslation();
  const view = describeReview(wizard, gallery);

  if (wizard.published) {
    return (
      <SuccessWrap>
        <SuccessIcon>
          <CheckCircle2 size={36} />
        </SuccessIcon>
        <WizardStepIntro
          title={
            wizard.isApproved
              ? t('vendor.wizard_publishedTitle')
              : t('vendor.wizard_publishedPendingTitle')
          }
          lead={
            wizard.isApproved
              ? t('vendor.wizard_publishedBody')
              : t('vendor.wizard_publishedPendingBody')
          }
        />
      </SuccessWrap>
    );
  }

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_reviewTitle')}
        lead={
          wizard.isLive
            ? t('vendor.wizard_reviewLeadLive')
            : wizard.isApproved
            ? t('vendor.wizard_reviewLead')
            : t('vendor.wizard_reviewLeadPending')
        }
      />

      {view.needsPhotos && (
        <Alert
          type="warning"
          showIcon
          title={t('vendor.wizard_noPhotosWarning')}
          action={
            <Button onClick={() => void wizard.goTo(PHOTOS_STEP)}>
              {t('vendor.wizard_addPhotos')}
            </Button>
          }
        />
      )}

      <ReviewPreviewWrap>
        {view.cover && (
          <ReviewCover>
            <img src={view.cover} alt={wizard.values.title} />
          </ReviewCover>
        )}
        {view.morePhotos.length > 0 && (
          <ReviewGallery>
            {view.morePhotos.map(photo => (
              <ReviewImg key={photo.id} src={photo.image_url} alt="" />
            ))}
          </ReviewGallery>
        )}

        <ReviewHeadline>{wizard.values.title}</ReviewHeadline>
        {view.rows.map(row => (
          <ReviewBlock key={row.key}>
            <ReviewLabel>{row.label}</ReviewLabel>
            <ReviewValue>{row.value}</ReviewValue>
          </ReviewBlock>
        ))}
        <PriceBreakdown
          pricing={wizard.pricing}
          note={t('vendor.wizard_addonNote')}
        />
      </ReviewPreviewWrap>
    </>
  );
}
