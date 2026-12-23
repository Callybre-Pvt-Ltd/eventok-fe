import { lazy, Suspense } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCartDock } from './helper';
import {
  Count,
  Detail,
  Dismiss,
  Dock,
  IconWrap,
  Label,
  Notice,
  Text,
} from './styled';

const CartDrawer = lazy(() => import('@/components/storefront/cart-drawer'));

/** Always in reach on every shopping page: what was added, and what it comes to. */
export function CartDock() {
  const { t } = useTranslation();
  const dock = useCartDock();

  return (
    <>
      {dock.droppedCount > 0 && (
        <Notice role="status">
          {t('storefront.cartDropped', { count: dock.droppedCount })}
          <Dismiss
            type="button"
            onClick={dock.dismissDropped}
            aria-label={t('common.close')}
          >
            <X size={16} />
          </Dismiss>
        </Notice>
      )}
      {dock.isVisible && (
        <Dock
          key={dock.confirming?.at}
          type="button"
          onClick={dock.open}
          aria-haspopup="dialog"
          $confirming={Boolean(dock.confirming)}
        >
          <IconWrap>
            {dock.confirming ? <Check size={20} /> : <ShoppingBag size={20} />}
            <Count>{dock.count}</Count>
          </IconWrap>
          <Text aria-live="polite">
            <Label>
              {dock.confirming
                ? t('storefront.dockAdded')
                : t('storefront.dockView')}
            </Label>
            <Detail>
              {dock.confirming?.title ??
                [t('storefront.shopResults', { count: dock.count }), dock.total]
                  .filter(Boolean)
                  .join(' · ')}
            </Detail>
          </Text>
        </Dock>
      )}
      {dock.wasOpened && (
        <Suspense fallback={null}>
          <CartDrawer open={dock.isOpen} onClose={dock.close} />
        </Suspense>
      )}
    </>
  );
}
