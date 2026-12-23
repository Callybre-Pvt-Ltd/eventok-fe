import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useCartLines } from '@/hooks/storefront/use-cart-lines';
import { formatPrice } from '@/utils/storefront/pricing';

const CONFIRM_MS = 3500;
const NOTICE_MS = 9000;

/** Pages that already show the selection, or have their own bar at the bottom. */
const HIDDEN_ON: string[] = [
  ROUTES.CART,
  ROUTES.CHECKOUT,
  ROUTES.ONE_CLICK_BOOKING,
  ROUTES.PACKAGE_BUILDER,
];

export function useCartDock() {
  const { pathname } = useLocation();
  const { lines, totals, basket } = useCartLines();
  const { lastAdded, cartCount, droppedCount, dismissDropped } = basket;
  const [doneAt, setDoneAt] = useState(() => lastAdded?.at ?? 0);
  const [isOpen, setIsOpen] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  useEffect(() => {
    if (!lastAdded) return;
    const timer = window.setTimeout(() => setDoneAt(lastAdded.at), CONFIRM_MS);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  useEffect(() => {
    if (!droppedCount) return;
    const timer = window.setTimeout(dismissDropped, NOTICE_MS);
    return () => window.clearTimeout(timer);
  }, [droppedCount, dismissDropped]);

  const added = lines.find(line => line.serviceSlug === lastAdded?.serviceSlug);
  const isConfirming = lastAdded !== null && lastAdded.at > doneAt;

  return {
    isVisible: cartCount > 0 && !HIDDEN_ON.includes(pathname),
    droppedCount,
    dismissDropped,
    count: cartCount,
    total: lines.length > 0 ? formatPrice(totals.subtotal) : '',
    confirming: isConfirming
      ? { at: lastAdded.at, title: added?.service.title }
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
