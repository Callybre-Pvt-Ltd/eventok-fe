import { useState } from 'react';
import type { PublicVendor } from '@/types';
import { useDesignTokens } from '../../hooks/useDesignTokens';

export function useVendorTile(vendor: PublicVendor) {
  const { colors } = useDesignTokens();
  const [isFav, setIsFav] = useState(false);
  const image =
    vendor.portfolio[0]?.url ?? '/images/events/indian-varmala-stage.webp';

  const toggleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFav(v => !v);
  };

  return { colors, image, isFav, toggleFav };
}
