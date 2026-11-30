import { Check, Plus, Sparkles } from 'lucide-react';
import { message } from 'antd';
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
  Header,
  Heading,
  MatchPill,
  PriceText,
  ReasonText,
  Subheading,
  Wrap,
} from './styled';

interface RecommendationStripProps {
  title: string;
  subtitle?: string;
  items: RecommendationItem[];
  compact?: boolean;
}

export function RecommendationStrip({
  title,
  subtitle,
  items,
  compact,
}: RecommendationStripProps) {
  const { cart, addToCart } = useBasket();

  if (!items.length) return null;

  const isInCart = (slug: string) =>
    cart.some(line => line.serviceSlug === slug);

  const handleQuickAdd = (item: RecommendationItem) => {
    if (isInCart(item.service.slug)) return;
    addToCart(item.service.slug);
    message.success(`Added "${item.service.title}" to your booking cart`);
  };

  return (
    <Wrap>
      <Header>
        <Heading>{title}</Heading>
        {subtitle ? <Subheading>{subtitle}</Subheading> : null}
      </Header>

      <Grid $compact={compact}>
        {items.map(item => {
          const added = isInCart(item.service.slug);
          const sameProvider =
            item.matchType.includes('same_vendor') ||
            item.matchType.includes('same_provider');
          const cover = item.imageUrl || item.service.images[0] || '';
          return (
            <Card key={item.service.id}>
              <CoverLink to={`/product/${item.service.slug}`}>
                {cover ? (
                  <CoverImg
                    src={cover}
                    alt={item.service.title}
                    loading="lazy"
                  />
                ) : (
                  <FallbackCover>
                    {item.categoryName || 'Event Extra'}
                  </FallbackCover>
                )}
                <MatchPill $sameProvider={sameProvider}>
                  <Sparkles size={10} />
                  {sameProvider
                    ? 'Same partner bundle'
                    : item.categoryName || 'Companion'}
                </MatchPill>
              </CoverLink>

              <CardBody>
                <ReasonText>{item.reason}</ReasonText>
                <CardTitle to={`/product/${item.service.slug}`}>
                  {item.service.title}
                </CardTitle>
                <FooterRow>
                  <PriceText>{formatPrice(item.service.price)}</PriceText>
                  <AddBtn
                    type="button"
                    $added={added}
                    onClick={() => handleQuickAdd(item)}
                  >
                    {added ? (
                      <>
                        <Check size={12} strokeWidth={3} /> Added
                      </>
                    ) : (
                      <>
                        <Plus size={12} strokeWidth={3} /> Add
                      </>
                    )}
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
