import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/customer-bookings/booking-card/styled';
import { ItemThumb } from '@/components/one-click-booking/item-thumb';
import { Muted } from '@/components/one-click-booking/shared/styled';
import type { ConsolidatedPreviewResponse } from '@/types';
import type { OneClickSelection } from '@/types/one-click-booking';
import { formatPrice } from '@/utils/storefront/pricing';
import { AVAILABILITY } from './helper';
import { Item, ItemText, Row, Status } from './styled';

interface ReviewItemProps {
  item: ConsolidatedPreviewResponse['items'][number];
  selection?: OneClickSelection;
  onRemove: (itemId: string) => void;
}

export function ReviewItem({ item, selection, onRemove }: ReviewItemProps) {
  const { t } = useTranslation();
  const availability = AVAILABILITY[item.availability_status];

  return (
    <Row>
      <Item>
        <ItemThumb imageUrl={item.image_url} title={item.title} />
        <ItemText>
          {item.title}
          {selection && selection.addons.length > 0 && (
            <Muted>
              {selection.addons.map(addon => `+ ${addon.name}`).join(', ')}
            </Muted>
          )}
          {selection?.notes && (
            <Muted>{t('planner.noteLine', { note: selection.notes })}</Muted>
          )}
          <Muted>{item.availability_reason}</Muted>
        </ItemText>
      </Item>
      <Status>
        <StatusBadge $tone={availability.tone}>
          {t(availability.labelKey)}
        </StatusBadge>
        {formatPrice(Number(item.line_total) || 0)}
        {!item.is_bookable && (
          <Button danger onClick={() => onRemove(item.item_id)}>
            {t('planner.remove')}
          </Button>
        )}
      </Status>
    </Row>
  );
}
