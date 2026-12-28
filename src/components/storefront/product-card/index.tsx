import { Check, Plus, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ServicePhoto } from '@/components/storefront/service-photo';
import type { CatalogService } from '@/types/catalog';
import { useProductCard } from './helper';
import {
  Actions,
  AddButton,
  Body,
  BookButton,
  Card,
  Media,
  OnwardsLabel,
  Price,
  PriceRow,
  Rating,
  TitleLink,
  TitleRow,
} from './styled';

interface ProductCardProps {
  service: CatalogService;
  width?: string;
}

export function ProductCard({ service, width }: ProductCardProps) {
  const { t } = useTranslation();
  const card = useProductCard(service);

  return (
    <Card $width={width}>
      <Media to={card.to}>
        <ServicePhoto
          image={service.images[0]}
          categorySlug={service.categorySlug}
          size="card"
        />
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
          <Price>{card.price}</Price>
          <OnwardsLabel>{t('storefront.onwards')}</OnwardsLabel>
        </PriceRow>

        <Actions>
          <BookButton type="button" onClick={card.book}>
            {t('storefront.bookNow')}
          </BookButton>
          <AddButton
            type="button"
            $added={card.isAdded}
            aria-pressed={card.isAdded}
            title={t(
              card.isAdded ? 'storefront.inCart' : 'storefront.addToCart',
            )}
            aria-label={t(
              card.isAdded
                ? 'storefront.cartRemoveNamed'
                : 'storefront.addNamed',
              { name: service.title },
            )}
            onClick={card.toggleAdded}
          >
            {card.isAdded ? <Check size={18} /> : <Plus size={18} />}
          </AddButton>
        </Actions>
      </Body>
    </Card>
  );
}
