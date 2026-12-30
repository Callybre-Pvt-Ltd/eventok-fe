import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { ProductCard } from '@/components/storefront/product-card';
import { ROUTES } from '@/constants/routes';
import {
  RailControls,
  RoundButton,
  Section,
  SectionHead,
  SectionInner,
  SectionSubtitle,
  TabItem,
  TabRow,
} from '@/components/storefront/shared/styled';
import { useServiceRail } from './helper';
import {
  CardSlot,
  ExploreTextLink,
  HeadActions,
  HeadTitle,
  HeadTitleGroup,
  Rail,
} from './styled';

export function ServiceRail() {
  const { t } = useTranslation();
  const rail = useServiceRail();

  const activeTabObj = rail.tabs.find(item => item.value === rail.tab);
  const activeHeading =
    rail.tab === 'all' || !activeTabObj
      ? t('storefront.trendingTitle')
      : activeTabObj.label;
  const exploreHref =
    rail.tab === 'all' ? ROUTES.SHOP : `/category/${rail.tab}`;

  return (
    <Section>
      <SectionInner>
        <SectionHead>
          <HeadTitleGroup>
            <HeadTitle>{activeHeading}</HeadTitle>
          </HeadTitleGroup>

          <HeadActions>
            <ExploreTextLink to={exploreHref}>
              {t('storefront.viewAll')}
              <ArrowRight size={15} aria-hidden="true" />
            </ExploreTextLink>
            <RailControls>
              <RoundButton
                type="button"
                onClick={() => rail.scrollBy(-1)}
                aria-label={t('storefront.scrollLeft')}
              >
                <ChevronLeft size={16} />
              </RoundButton>
              <RoundButton
                type="button"
                onClick={() => rail.scrollBy(1)}
                aria-label={t('storefront.scrollRight')}
              >
                <ChevronRight size={16} />
              </RoundButton>
            </RailControls>
          </HeadActions>
        </SectionHead>

        <TabRow ref={rail.tabRef} role="tablist">
          {rail.tabs.map(item => (
            <TabItem
              key={item.value}
              type="button"
              role="tab"
              aria-selected={rail.tab === item.value}
              $active={rail.tab === item.value}
              onClick={() => rail.setTab(item.value)}
            >
              {item.label}
            </TabItem>
          ))}
        </TabRow>

        <Rail ref={rail.railRef}>
          {rail.isLoading ? (
            <LoadingState />
          ) : rail.isError ? (
            <ErrorState
              message={t('storefront.catalogFailed')}
              onRetry={rail.retry}
            />
          ) : rail.services.length === 0 ? (
            <SectionSubtitle>{t('storefront.railEmpty')}</SectionSubtitle>
          ) : (
            <>
              {rail.services.map(service => (
                <CardSlot key={service.id}>
                  <ProductCard service={service} />
                </CardSlot>
              ))}
            </>
          )}
        </Rail>
      </SectionInner>
    </Section>
  );
}
