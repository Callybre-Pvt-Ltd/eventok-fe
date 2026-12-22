import { Heart, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CatalogService } from '@/types/catalog';
import { useProductCard } from './helper';
import {
  Body,
  BookButton,
  Card,
  EmptyMedia,
  Image,
  Media,
  OnwardsLabel,
  Price,
  PriceGroup,
  PriceRow,
  Rating,
  TitleLink,
  TitleRow,
  WishButton,
} from './styled';

interface ProductCardProps {
  service: CatalogService;
  width?: string;
}

export function ProductCard({ service, width }: ProductCardProps) {
  const { t } = useTranslation();
  const card = useProductCard(service);
  const cover = service.images[0];

  return (
    <Card $width={width}>
      <Media to={card.to}>
        {cover ? (
          <Image src={cover} alt="" loading="lazy" />
        ) : (
          <EmptyMedia aria-hidden>{t('storefront.noPhoto')}</EmptyMedia>
        )}
        <WishButton
          type="button"
          $active={card.wishlisted}
          onClick={card.toggleWish}
          aria-label={
            card.wishlisted
              ? t('storefront.removeFromWishlist')
              : t('storefront.addToWishlist')
          }
        >
          <Heart size={15} fill={card.wishlisted ? 'currentColor' : 'none'} />
        </WishButton>
      </Media>

      <Body>
        <TitleRow>
          <TitleLink to={card.to}>{service.title}</TitleLink>
          {service.rating > 0 && (
            <Rating>
              <Star size={12} fill="currentColor" aria-hidden="true" />
              {service.rating.toFixed(1)}
            </Rating>
          )}
        </TitleRow>

        <PriceRow>
          <PriceGroup>
            <Price>{card.price}</Price>
            <OnwardsLabel>{t('storefront.onwards')}</OnwardsLabel>
          </PriceGroup>
          <BookButton type="button" onClick={card.book}>
            {t('storefront.bookNow')}
          </BookButton>
        </PriceRow>
      </Body>
    </Card>
  );
}
