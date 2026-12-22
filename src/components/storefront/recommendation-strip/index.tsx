import { Check, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useBasket } from '@/hooks/storefront/use-basket';
import type { RecommendationItem } from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  AddBtn,
  Card,
  CardBody,
  CardTitle,
  CoverImg,
  CoverLink,
  FallbackCover,
  FooterRow,
  Grid,
  Heading,
  PriceText,
  Wrap,
} from './styled';

interface RecommendationStripProps {
  title: string;
  items: RecommendationItem[];
}

export function RecommendationStrip({
  title,
  items,
}: RecommendationStripProps) {
  const { t } = useTranslation();
  const { cart, addToCart, removeFromCart } = useBasket();

  if (!items.length) return null;

  return (
    <Wrap>
      <Heading>{title}</Heading>
      <Grid>
        {items.map(({ service, imageUrl }) => {
          const added = cart.some(line => line.serviceSlug === service.slug);
          const cover = imageUrl || service.images[0];
          return (
            <Card key={service.id}>
              <CoverLink to={`/product/${service.slug}`} tabIndex={-1}>
                {cover ? (
                  <CoverImg src={cover} alt="" loading="lazy" />
                ) : (
                  <FallbackCover>{t('storefront.noPhoto')}</FallbackCover>
                )}
              </CoverLink>
              <CardBody>
                <CardTitle to={`/product/${service.slug}`}>
                  {service.title}
                </CardTitle>
                <FooterRow>
                  <PriceText>{formatPrice(service.price)}</PriceText>
                  <AddBtn
                    type="button"
                    aria-pressed={added}
                    onClick={() =>
                      added
                        ? removeFromCart(service.slug)
                        : addToCart(service.slug)
                    }
                  >
                    {added ? <Check size={15} /> : <Plus size={15} />}
                    {added ? t('storefront.added') : t('storefront.add')}
                  </AddBtn>
                </FooterRow>
              </CardBody>
            </Card>
          );
        })}
      </Grid>
    </Wrap>
  );
}
