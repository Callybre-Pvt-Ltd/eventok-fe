import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useBasket } from '@/hooks/storefront/use-basket';

const CITY_STORAGE_KEY = 'eventok_city';

export const POPULAR_CITIES = [
  'Indore',
  'Bhopal',
  'Ahmedabad',
  'Delhi NCR',
  'Mumbai',
  'Jaipur',
  'Bengaluru',
  'Pune',
] as const;

const PLACEHOLDER_KEYS = [
  'Birthday decoration',
  'Wedding decoration',
  'Anniversary room decor',
  'Baby shower setup',
  'Haldi decoration',
];

export function useStoreHeader() {
  const navigate = useNavigate();
  const { cartCount, wishlist } = useBasket();
  const [term, setTerm] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [city, setCityState] = useState<string>(() => {
    try {
      return localStorage.getItem(CITY_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    const id = window.setInterval(
      () => setPlaceholderIndex(prev => (prev + 1) % PLACEHOLDER_KEYS.length),
      3200,
    );
    return () => window.clearInterval(id);
  }, []);

  const setCity = useCallback((nextCity: string) => {
    const cleaned = nextCity.trim();
    setCityState(cleaned);
    try {
      if (cleaned) {
        localStorage.setItem(CITY_STORAGE_KEY, cleaned);
      } else {
        localStorage.removeItem(CITY_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
    setLocationOpen(false);
  }, []);

  const submit = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      const query = term.trim();
      navigate(
        query ? `${ROUTES.SHOP}?q=${encodeURIComponent(query)}` : ROUTES.SHOP,
      );
    },
    [navigate, term],
  );

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openLocation = useCallback(() => setLocationOpen(true), []);
  const closeLocation = useCallback(() => setLocationOpen(false), []);

  return {
    term,
    setTerm,
    submit,
    menuOpen,
    openMenu,
    closeMenu,
    locationOpen,
    openLocation,
    closeLocation,
    city,
    setCity,
    cartCount,
    wishlistCount: wishlist.length,
    placeholder: PLACEHOLDER_KEYS[placeholderIndex],
  };
}
