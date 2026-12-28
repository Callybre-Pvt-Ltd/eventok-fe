import { useCallback, useState } from 'react';
import { RECENTLY_VIEWED_STORAGE_KEY } from '@/constants/catalog';
import { readStorage, writeStorage } from '@/utils/storefront/storage';

const REMEMBERED = 12;

/** Services opened on this device, newest first. */
export function useRecentlyViewed() {
  const [viewed, setViewed] = useState(() =>
    readStorage<string[]>(RECENTLY_VIEWED_STORAGE_KEY, []),
  );

  const remember = useCallback((serviceId: string) => {
    setViewed(current => {
      const next = [
        serviceId,
        ...current.filter(item => item !== serviceId),
      ].slice(0, REMEMBERED);
      writeStorage(RECENTLY_VIEWED_STORAGE_KEY, next);
      return next;
    });
  }, []);

  return { viewed, remember };
}
