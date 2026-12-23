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
import { CART_STORAGE_KEY, WISHLIST_STORAGE_KEY } from '@/constants/catalog';
import type { CartAddonSelection, CartLine } from '@/types/catalog';
import { readStorage, writeStorage } from '@/utils/storefront/storage';

interface AddToCartOptions {
  eventDate?: string;
  addons?: CartAddonSelection[];
}

interface BasketContextValue {
  cart: CartLine[];
  wishlist: string[];
  cartCount: number;
  /** The newest addition since the page was opened, for confirming it on screen. */
  lastAdded: { serviceSlug: string; at: number } | null;
  addToCart: (
    serviceSlug: string,
    eventDateOrOpts?: string | AddToCartOptions,
  ) => void;
  removeFromCart: (serviceSlug: string) => void;
  setEventDate: (serviceSlug: string, eventDate: string) => void;
  setServiceAddons: (serviceSlug: string, addons: CartAddonSelection[]) => void;
  clearCart: () => void;
  toggleWishlist: (serviceSlug: string) => void;
  isWishlisted: (serviceSlug: string) => boolean;
}

const BasketContext = createContext<BasketContextValue | null>(null);

export function BasketProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() =>
    readStorage<CartLine[]>(CART_STORAGE_KEY, []),
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, []),
  );

  const [lastAdded, setLastAdded] =
    useState<BasketContextValue['lastAdded']>(null);

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(WISHLIST_STORAGE_KEY, wishlist);
  }, [wishlist]);

  const addToCart = useCallback(
    (serviceSlug: string, eventDateOrOpts?: string | AddToCartOptions) => {
      const opts: AddToCartOptions =
        typeof eventDateOrOpts === 'string'
          ? { eventDate: eventDateOrOpts }
          : eventDateOrOpts ?? {};

      setLastAdded({ serviceSlug, at: Date.now() });
      setCart(prev => {
        const existing = prev.find(line => line.serviceSlug === serviceSlug);
        if (!existing) {
          return [
            ...prev,
            {
              serviceSlug,
              eventDate: opts.eventDate,
              addons: opts.addons?.length ? opts.addons : undefined,
            },
          ];
        }
        return prev.map(line =>
          line.serviceSlug === serviceSlug
            ? {
                ...line,
                eventDate: opts.eventDate ?? line.eventDate,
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

  const setEventDate = useCallback((serviceSlug: string, eventDate: string) => {
    setCart(prev =>
      prev.map(line =>
        line.serviceSlug === serviceSlug ? { ...line, eventDate } : line,
      ),
    );
  }, []);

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

  const toggleWishlist = useCallback((serviceSlug: string) => {
    setWishlist(prev =>
      prev.includes(serviceSlug)
        ? prev.filter(slug => slug !== serviceSlug)
        : [...prev, serviceSlug],
    );
  }, []);

  const value = useMemo<BasketContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount: cart.length,
      lastAdded,
      addToCart,
      removeFromCart,
      setEventDate,
      setServiceAddons,
      clearCart,
      toggleWishlist,
      isWishlisted: (serviceSlug: string) => wishlist.includes(serviceSlug),
    }),
    [
      cart,
      wishlist,
      lastAdded,
      addToCart,
      removeFromCart,
      setEventDate,
      setServiceAddons,
      clearCart,
      toggleWishlist,
    ],
  );

  return createElement(BasketContext.Provider, { value }, children);
}

export function useBasket(): BasketContextValue {
  const ctx = useContext(BasketContext);
  if (!ctx) throw new Error('useBasket must be used within BasketProvider');
  return ctx;
}
