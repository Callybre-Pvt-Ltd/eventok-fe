import { Alert } from 'antd';
import { useTranslation } from 'react-i18next';
import { ReviewItem } from '@/components/one-click-booking/review-item';
import { ReviewSummary } from '@/components/one-click-booking/review-summary';
import {
  Line,
  LineText,
  Muted,
  Panel,
  PanelTitle,
  Stack,
  TwoColumns,
} from '@/components/one-click-booking/shared/styled';
import type { ConsolidatedPreviewResponse } from '@/types';
import type {
  OneClickEventDetails,
  OneClickSelection,
} from '@/types/one-click-booking';
import { useReviewPanel } from './helper';
import { Items } from './styled';

interface ReviewPanelProps {
  preview: ConsolidatedPreviewResponse;
  selections: OneClickSelection[];
  details: OneClickEventDetails;
  isSignedIn: boolean;
  submitting: boolean;
  onRemoveItem: (itemId: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function ReviewPanel({
  preview,
  selections,
  details,
  isSignedIn,
  submitting,
  onRemoveItem,
  onBack,
  onSubmit,
}: ReviewPanelProps) {
  const { t } = useTranslation();
  const { blocked, banner, facts } = useReviewPanel(preview, details);

  return (
    <TwoColumns>
      <Stack>
        <Alert type={banner.type} title={banner.title} showIcon />
        <Panel>
          <PanelTitle>{t('planner.stepServices')}</PanelTitle>
          <Items>
            {preview.items.map(item => (
              <ReviewItem
                key={item.item_id}
                item={item}
                selection={selections.find(pick => pick.id === item.item_id)}
                onRemove={onRemoveItem}
              />
            ))}
          </Items>
        </Panel>
        <Panel>
          <PanelTitle>{t('planner.yourEvent')}</PanelTitle>
          {facts.map(fact => (
            <Line key={fact.label}>
              <Muted>{fact.label}</Muted>
              <LineText>{fact.value}</LineText>
            </Line>
          ))}
        </Panel>
      </Stack>
      <ReviewSummary
        preview={preview}
        blocked={blocked}
        submitting={submitting}
        isSignedIn={isSignedIn}
        onBack={onBack}
        onSubmit={onSubmit}
      />
    </TwoColumns>
  );
}
