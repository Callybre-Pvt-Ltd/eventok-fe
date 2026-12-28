import { useState } from 'react';
import dayjs, { type Dayjs } from 'dayjs';
import { useBasket } from '@/hooks/storefront/use-basket';

export function useEventDateModal(onClose: () => void) {
  const { eventDate, setEventDate } = useBasket();
  const [shown, setShown] = useState(() => dayjs(eventDate || undefined));

  const finish = (date: string) => {
    setEventDate(date);
    onClose();
  };

  return {
    shown,
    month: shown.format('MMMM YYYY'),
    canGoBack: shown.isAfter(dayjs(), 'month'),
    move: (months: number) => setShown(shown.add(months, 'month')),
    isPast: (date: Dayjs) => date.isBefore(dayjs(), 'day'),
    isChosen: (date: Dayjs) => date.format('YYYY-MM-DD') === eventDate,
    hasDate: Boolean(eventDate),
    choose: (date: Dayjs) => {
      setShown(date);
      finish(date.format('YYYY-MM-DD'));
    },
    clear: () => finish(''),
  };
}
