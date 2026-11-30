import { useTranslation } from 'react-i18next';
import type { CatalogService } from '@/types/catalog';
import { usePdpTabs } from './helper';
import {
  Body,
  CategoryBadge,
  FeatureMeta,
  FeatureName,
  FeatureRow,
  IncludedChip,
  Intro,
  List,
  ListItem,
  Panel,
  Paragraph,
  QuantityBadge,
  Tab,
  TabBar,
} from './styled';

export function PdpTabs({ service }: { service: CatalogService }) {
  const { t } = useTranslation();
  const { tab, setTab, tabs, labels } = usePdpTabs();

  return (
    <Panel>
      <TabBar role="tablist">
        {tabs.map(item => (
          <Tab
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            $active={tab === item}
            onClick={() => setTab(item)}
          >
            {t(labels[item])}
          </Tab>
        ))}
      </TabBar>

      <Body>
        {tab === 'whatsIncluded' && (
          <>
            <Intro>
              {service.whatsIncluded.length > 0
                ? `${service.whatsIncluded.length} items & facilities included — review every item before booking.`
                : t('storefront.pdpIncludedIntro')}
            </Intro>
            {service.whatsIncluded.length ? (
              service.whatsIncluded.map((item, idx) => (
                <FeatureRow key={`${item.label}-${idx}`}>
                  <FeatureName>{item.label}</FeatureName>
                  <FeatureMeta>
                    {item.category ? (
                      <CategoryBadge>{item.category}</CategoryBadge>
                    ) : null}
                    {item.quantity ? (
                      <QuantityBadge>{item.quantity}</QuantityBadge>
                    ) : null}
                    <IncludedChip>
                      {t('storefront.pdpIncludedChip')}
                    </IncludedChip>
                  </FeatureMeta>
                </FeatureRow>
              ))
            ) : (
              <Paragraph>Vendor has not listed inclusions yet.</Paragraph>
            )}
          </>
        )}

        {tab === 'goodToKnow' && (
          <List>
            {service.goodToKnow.length ? (
              service.goodToKnow.map(item => (
                <ListItem key={item}>{item}</ListItem>
              ))
            ) : (
              <Paragraph>No extra notes from the vendor yet.</Paragraph>
            )}
          </List>
        )}

        {tab === 'aboutExperience' && (
          <Paragraph>
            {service.aboutExperience || 'No description yet.'}
          </Paragraph>
        )}

        {tab === 'cancellationPolicy' && (
          <List>
            {service.cancellationPolicy.length ? (
              service.cancellationPolicy.map(item => (
                <ListItem key={item}>{item}</ListItem>
              ))
            ) : (
              <Paragraph>
                Cancellation terms will be confirmed with the vendor after
                booking.
              </Paragraph>
            )}
          </List>
        )}
      </Body>
    </Panel>
  );
}
