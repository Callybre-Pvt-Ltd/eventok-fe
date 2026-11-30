import { useMemo, useState } from 'react';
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
  FilterChip,
  FilterChips,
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
  showFilters?: boolean;
}

export function RecommendationStrip({
  title,
  subtitle,
  items,
  compact,
  showFilters = false,
}: RecommendationStripProps) {
  const { cart, addToCart, removeFromCart } = useBasket();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categoryTabs = useMemo(() => {
    const names = Array.from(
      new Set(
        items
          .map(item => item.categoryName)
          .filter((name): name is string => Boolean(name)),
      ),
    );
    return names.length >= 2 ? ['ALL', ...names] : [];
  }, [items]);

  const visibleItems = useMemo(() => {
    if (!showFilters || activeCategory === 'ALL') return items;
    const filtered = items.filter(item => item.categoryName === activeCategory);
    return filtered.length ? filtered : items;
  }, [activeCategory, items, showFilters]);

  if (!items.length) return null;

  const isInCart = (slug: string) =>
    cart.some(line => line.serviceSlug === slug);

  const handleToggle = (item: RecommendationItem) => {
    if (isInCart(item.service.slug)) {
      removeFromCart(item.service.slug);
      message.info(`Removed "${item.service.title}" from your booking cart`);
      return;
    }
    addToCart(item.service.slug);
    message.success(`Added "${item.service.title}" to your booking cart`);
  };

  return (
    <Wrap>
      {(title || subtitle) && (
        <Header>
          {title ? <Heading>{title}</Heading> : null}
          {subtitle ? <Subheading>{subtitle}</Subheading> : null}
        </Header>
      )}

      {showFilters && categoryTabs.length > 0 ? (
        <FilterChips>
          {categoryTabs.map(tab => (
            <FilterChip
              key={tab}
              type="button"
              $active={activeCategory === tab}
              onClick={() => setActiveCategory(tab)}
            >
              {tab === 'ALL' ? `All (${items.length})` : tab}
            </FilterChip>
          ))}
        </FilterChips>
      ) : null}

      <Grid $compact={compact}>
        {visibleItems.map(item => {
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
                    ? 'Same partner · Priority'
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
                    title={
                      added
                        ? 'Click to remove from cart'
                        : 'Add complementary service to cart'
                    }
                    onClick={() => handleToggle(item)}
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
