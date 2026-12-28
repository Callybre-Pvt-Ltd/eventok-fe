import { Button, Drawer } from 'antd';
import { Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { ServicePhoto } from '@/components/storefront/service-photo';
import { ROUTES } from '@/constants/routes';
import { useCartDrawer } from './helper';
import {
  Actions,
  Line,
  LineBody,
  LineExtra,
  LinePrice,
  Lines,
  LineTitle,
  PhotoWrap,
  Remove,
  Total,
} from './styled';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { t } = useTranslation();
  const cart = useCartDrawer(onClose);

  return (
    <Drawer
      title={t('storefront.dockTitle', { count: cart.count })}
      placement={cart.placement}
      size={cart.size}
      open={open && cart.count > 0}
      onClose={onClose}
      footer={
        <Actions>
          {cart.total && (
            <Total>
              <span>{t('storefront.cartTotal')}</span>
              <strong>{cart.total}</strong>
            </Total>
          )}
          <Button
            type="primary"
            size="large"
            block
            disabled={!cart.total}
            onClick={cart.checkout}
          >
            {t('storefront.cartCheckout')}
          </Button>
          <Link to={ROUTES.CART} onClick={onClose}>
            <Button size="large" block>
              {t('storefront.dockOpenCart')}
            </Button>
          </Link>
        </Actions>
      }
    >
      {cart.isLoading ? (
        <LoadingState />
      ) : cart.isError ? (
        <ErrorState message={t('storefront.cartFailed')} onRetry={cart.retry} />
      ) : (
        <Lines>
          {cart.lines.map(line => (
            <Line key={line.serviceSlug}>
              <PhotoWrap>
                <ServicePhoto
                  image={line.service.images[0]}
                  categorySlug={line.service.categorySlug}
                  size="thumb"
                />
              </PhotoWrap>
              <LineBody>
                <LineTitle
                  to={`/product/${line.serviceSlug}`}
                  onClick={onClose}
                >
                  {line.service.title}
                </LineTitle>
                {line.extras > 0 && (
                  <LineExtra>
                    {t('storefront.dockExtras', { count: line.extras })}
                  </LineExtra>
                )}
                <LinePrice>{line.price}</LinePrice>
              </LineBody>
              <Remove
                type="button"
                onClick={() => cart.remove(line.serviceSlug)}
                aria-label={t('storefront.cartRemoveNamed', {
                  name: line.service.title,
                })}
              >
                <Trash2 size={17} />
              </Remove>
            </Line>
          ))}
        </Lines>
      )}
    </Drawer>
  );
}
