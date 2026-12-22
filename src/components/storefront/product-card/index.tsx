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
  NewChip,
  OnwardsLabel,
  Price,
  PriceGroup,
  PriceRow,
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
  const badgeText =
    service.rating > 0 ? service.rating.toFixed(1) : t('storefront.newTag');

  return (
    <Card $width={width}>
      <Media to={card.to}>
        {cover ? (
          <Image src={cover} alt={service.title} loading="lazy" />
        ) : (
          <EmptyMedia aria-hidden>No photo</EmptyMedia>
        )}
        <WishButton
          type="button"
          $active={card.wishlisted}
          onClick={card.toggleWish}
          aria-label={
            card.wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
          }
        >
          <Heart size={15} fill={card.wishlisted ? 'currentColor' : 'none'} />
        </WishButton>
      </Media>

      <Body>
        <TitleRow>
          <TitleLink to={card.to}>{service.title}</TitleLink>
          <NewChip>
            <Star size={10} fill="currentColor" />
            {badgeText}
          </NewChip>
        </TitleRow>

        <PriceRow>
          <PriceGroup>
            <Price>{card.price}</Price>
            <OnwardsLabel>Onwards</OnwardsLabel>
          </PriceGroup>
          <BookButton type="button" onClick={card.book}>
            {t('storefront.bookNow')}
          </BookButton>
        </PriceRow>
      </Body>
    </Card>
  );
}
