import { Check, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LinkTile } from '@/components/storefront/link-tile';
import { ServicePhoto } from '@/components/storefront/service-photo';
import { ROUTES } from '@/constants/routes';
import type { RecommendationItem } from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import { useRecommendationStrip } from './helper';
import {
  AddBtn,
  Card,
  CardBody,
  CardTitle,
  CoverLink,
  FooterRow,
  Heading,
  PriceText,
  Rail,
  Reason,
  Subheading,
  Wrap,
} from './styled';

interface RecommendationStripProps {
  title: string;
  subtitle?: string;
  items: RecommendationItem[];
}

export function RecommendationStrip({
  title,
  subtitle,
  items,
}: RecommendationStripProps) {
  const { t } = useTranslation();
  const { isAdded, toggle } = useRecommendationStrip();

  if (!items.length) return null;

  return (
    <Wrap aria-label={title}>
      <Heading>{title}</Heading>
      {subtitle && <Subheading>{subtitle}</Subheading>}
      <Rail>
        {items.map(({ service, imageUrl, reason, categoryName }) => {
          const added = isAdded(service.slug);
          return (
            <Card key={service.id}>
              <CoverLink
                to={`/product/${service.slug}`}
                tabIndex={-1}
                aria-hidden="true"
              >
                <ServicePhoto
                  image={imageUrl || service.images[0]}
                  categorySlug={service.categorySlug}
                  size="card"
                />
              </CoverLink>
              <CardBody>
                <CardTitle to={`/product/${service.slug}`}>
                  {service.title}
                </CardTitle>
                <Reason>{reason || categoryName}</Reason>
                <FooterRow>
                  <PriceText>{formatPrice(service.price)}</PriceText>
                  <AddBtn
                    type="button"
                    aria-pressed={added}
                    aria-label={t(
                      added
                        ? 'storefront.cartRemoveNamed'
                        : 'storefront.addNamed',
                      { name: service.title },
                    )}
                    onClick={() => toggle(service)}
                  >
                    {added ? <Check size={15} /> : <Plus size={15} />}
                    {added ? t('storefront.added') : t('storefront.add')}
                  </AddBtn>
                </FooterRow>
              </CardBody>
            </Card>
          );
        })}
        <LinkTile
          to={ROUTES.SHOP}
          title={t('storefront.moreTile')}
          text={t('storefront.moreTileText')}
        />
      </Rail>
    </Wrap>
  );
}
