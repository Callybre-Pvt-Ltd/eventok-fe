import { lazy, Suspense } from 'react';
import { CalendarDays } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEventDate } from './helper';
import { Caption, Label, Trigger, Value } from './styled';

const EventDateModal = lazy(
  () => import('@/components/storefront/event-date-modal'),
);

/** The day being planned for, chosen once and used by every booking form. */
export function EventDate() {
  const { t } = useTranslation();
  const date = useEventDate();

  return (
    <>
      <Trigger type="button" onClick={date.open} aria-haspopup="dialog">
        <CalendarDays size={19} aria-hidden="true" />
        <Label>
          <Caption>
            {date.chosen
              ? t('storefront.eventDateIn', { count: date.chosen.days })
              : t('storefront.eventDate')}
          </Caption>
          <Value>{date.chosen?.label ?? t('storefront.eventDateAdd')}</Value>
        </Label>
      </Trigger>
      {date.wasOpened && (
        <Suspense fallback={null}>
          <EventDateModal open={date.isOpen} onClose={date.close} />
        </Suspense>
      )}
    </>
  );
}
