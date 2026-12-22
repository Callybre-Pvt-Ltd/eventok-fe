import dayjs from 'dayjs';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  Line,
  LineText,
  Muted,
  Total,
  TotalBlock,
} from '@/components/one-click-booking/shared/styled';
import { ROUTES } from '@/constants/routes';
import type { ConsolidatedBooking } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  AgainButton,
  BookingsLink,
  Buttons,
  Card,
  Code,
  Head,
  Title,
} from './styled';

interface ReceiptProps {
  booking: ConsolidatedBooking;
  onPlanAnother: () => void;
}

export function Receipt({ booking, onPlanAnother }: ReceiptProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <Head>
        <CheckCircle2 size={40} aria-hidden="true" />
        <Title>{t('planner.sentTitle')}</Title>
        <Muted>
          {t('planner.sentText', {
            date: dayjs(booking.event_date).format('DD MMM YYYY'),
            place: booking.location,
          })}
        </Muted>
        <Code>{booking.reference_code}</Code>
      </Head>
      {booking.items.map(item => (
        <Line key={item.booking_id}>
          <LineText>{item.item_title}</LineText>
          <Muted>{item.availability_label}</Muted>
        </Line>
      ))}
      <TotalBlock>
        <Line>
          <span>{t('storefront.cartTotal')}</span>
          <Total>{formatPrice(Number(booking.total_amount) || 0)}</Total>
        </Line>
      </TotalBlock>
      <Buttons>
        <BookingsLink to={ROUTES.CUSTOMER_BOOKINGS}>
          {t('planner.viewBookings')}
        </BookingsLink>
        <AgainButton type="button" onClick={onPlanAnother}>
          {t('planner.planAnother')}
        </AgainButton>
      </Buttons>
    </Card>
  );
}
