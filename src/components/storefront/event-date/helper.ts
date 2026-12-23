import { useState } from 'react';
import { useBasket } from '@/hooks/storefront/use-basket';
import { daysUntil, shortDate } from '@/utils/storefront/event-date';

export function useEventDate() {
  const { eventDate } = useBasket();
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  return {
    chosen: eventDate
      ? { label: shortDate(eventDate), days: daysUntil(eventDate) }
      : null,
    isOpen,
    wasOpened,
    open: () => {
      setWasOpened(true);
      setIsOpen(true);
    },
    close: () => setIsOpen(false),
  };
}
