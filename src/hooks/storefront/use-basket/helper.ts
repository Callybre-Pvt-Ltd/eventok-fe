import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { CART_STORAGE_KEY, EVENT_DATE_STORAGE_KEY } from '@/constants/catalog';
import type { CartAddonSelection, CartLine } from '@/types/catalog';
import { upcomingDate } from '@/utils/storefront/event-date';
import { readStorage, writeStorage } from '@/utils/storefront/storage';

/** Older versions kept other names here, which the catalogue cannot look up. */
const SERVICE_ID = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i;

const readCart = (): CartLine[] => {
  const stored = readStorage<unknown>(CART_STORAGE_KEY, []);
  return Array.isArray(stored)
    ? stored.filter(line => SERVICE_ID.test(line?.serviceSlug))
    : [];
};

interface AddToCartOptions {
  addons?: CartAddonSelection[];
}

interface BasketContextValue {
  cart: CartLine[];
  cartCount: number;
  /** The newest addition since the page was opened, for confirming it on screen. */
  lastAdded: { serviceSlug: string; at: number } | null;
  /** How many services were just taken out because they are no longer offered. */
  droppedCount: number;
  /** The day being planned for, as YYYY-MM-DD, or empty. Every booking form starts with it. */
  eventDate: string;
  setEventDate: (eventDate: string) => void;
  addToCart: (serviceSlug: string, options?: AddToCartOptions) => void;
  removeFromCart: (serviceSlug: string) => void;
  dropUnavailable: (serviceSlugs: string[]) => void;
  dismissDropped: () => void;
  setServiceAddons: (serviceSlug: string, addons: CartAddonSelection[]) => void;
  clearCart: () => void;
}

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(readCart);
  const [eventDate, setEventDate] = useState(() =>
    upcomingDate(readStorage<string>(EVENT_DATE_STORAGE_KEY, '')),
  );
  const [droppedCount, setDroppedCount] = useState(0);
  const [lastAdded, setLastAdded] =
    useState<BasketContextValue['lastAdded']>(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(EVENT_DATE_STORAGE_KEY, eventDate);
  }, [eventDate]);

  const addToCart = useCallback(
    (serviceSlug: string, opts: AddToCartOptions = {}) => {
      setLastAdded({ serviceSlug, at: Date.now() });
      setCart(prev => {
        const existing = prev.find(line => line.serviceSlug === serviceSlug);
        if (!existing) {
          return [
            ...prev,
            {
              serviceSlug,
              addons: opts.addons?.length ? opts.addons : undefined,
            },
          ];
        }
        return prev.map(line =>
          line.serviceSlug === serviceSlug
            ? {
                ...line,
                addons:
                  opts.addons !== undefined
                    ? opts.addons.length > 0
                      ? opts.addons
                      : undefined
                    : line.addons,
              }
            : line,
        );
      });
    },
    [],
  );

  const removeFromCart = useCallback((serviceSlug: string) => {
    setCart(prev => prev.filter(line => line.serviceSlug !== serviceSlug));
  }, []);

  const dropUnavailable = useCallback((serviceSlugs: string[]) => {
    setCart(prev =>
      prev.filter(line => !serviceSlugs.includes(line.serviceSlug)),
    );
    setDroppedCount(serviceSlugs.length);
  }, []);

  const dismissDropped = useCallback(() => setDroppedCount(0), []);

  const setServiceAddons = useCallback(
    (serviceSlug: string, addons: CartAddonSelection[]) => {
      setCart(prev =>
        prev.map(line =>
          line.serviceSlug === serviceSlug
            ? { ...line, addons: addons.length ? addons : undefined }
            : line,
        ),
      );
    },
    [],
  );

  const clearCart = useCallback(() => setCart([]), []);

  const value = useMemo<BasketContextValue>(
    () => ({
      cart,
      cartCount: cart.length,
      lastAdded,
      droppedCount,
      eventDate,
      addToCart,
      removeFromCart,
      dropUnavailable,
      dismissDropped,
      setEventDate,
      setServiceAddons,
      clearCart,
    }),
    [
      cart,
      lastAdded,
      droppedCount,
      eventDate,
      addToCart,
      removeFromCart,
      dropUnavailable,
      dismissDropped,
      setServiceAddons,
      clearCart,
    ],
  );

  return createElement(BasketContext.Provider, { value }, children);
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error('useBasket must be used within BasketProvider');
  return ctx;
}
