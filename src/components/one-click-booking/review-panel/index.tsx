import { Alert, Spin } from 'antd';
import { ErrorState } from '@/components/global/error-state';
import { ContactForm } from '@/components/one-click-booking/contact-form';
import type { ContactFormProps } from '@/components/one-click-booking/contact-form/helper';
import { ReviewItem } from '@/components/one-click-booking/review-item';
import { ReviewSummary } from '@/components/one-click-booking/review-summary';
import {
  Line,
  LineText,
  Panel,
  PanelTitle,
  Stack,
  TwoColumns,
} from '@/components/one-click-booking/shared/styled';
import type { usePlanReview } from '@/hooks/one-click-booking/use-plan-review';
import type { OneClickSelection } from '@/types/one-click-booking';
import { selectionLineTotal } from '@/utils/one-click-booking/plan';
import { formatPrice } from '@/utils/storefront/pricing';
import { useReviewPanel } from './helper';
import { Checking, Items } from './styled';

interface ReviewPanelProps extends ContactFormProps {
  review: ReturnType<typeof usePlanReview>;
  selections: OneClickSelection[];
  total: number;
  isSignedIn: boolean;
  onRemoveItem: (itemId: string) => void;
  onBack: () => void;
  onSubmit: () => void;
}

export function ReviewPanel({
  review,
  selections,
  total,
  isSignedIn,
  onRemoveItem,
  onBack,
  onSubmit,
  ...contact
}: ReviewPanelProps) {
  const { t, blocked, banner } = useReviewPanel(review.preview);

  return (
    <TwoColumns>
      <Stack>
        <Panel>
          <PanelTitle>{t('planner.yourServices')}</PanelTitle>
          {review.isChecking && (
            <>
              <Checking role="status">
                <Spin size="small" />
                {t('planner.checking')}
              </Checking>
              {selections.map(item => (
                <Line key={item.key}>
                  <LineText>{item.title}</LineText>
                  <span>{formatPrice(selectionLineTotal(item))}</span>
                </Line>
              ))}
            </>
          )}
          {!review.isChecking && review.checkError && (
            <ErrorState
              message={review.checkError}
              onRetry={review.checkAgain}
            />
          )}
          {!review.isChecking && review.preview && banner && (
            <>
              <Alert type={banner.type} title={banner.title} showIcon />
              <Items>
                {review.preview.items.map(item => (
                  <ReviewItem
                    key={item.item_id}
                    item={item}
                    selection={selections.find(
                      pick => pick.id === item.item_id,
                    )}
                    onRemove={onRemoveItem}
                  />
                ))}
              </Items>
            </>
          )}
        </Panel>
        <ContactForm {...contact} />
      </Stack>
      <ReviewSummary
        preview={review.preview}
        serviceCount={selections.length}
        total={total}
        blocked={blocked || !review.preview || review.isChecking}
        submitting={review.isSubmitting}
        isSignedIn={isSignedIn}
        onBack={onBack}
        onSubmit={onSubmit}
      />
    </TwoColumns>
  );
}
