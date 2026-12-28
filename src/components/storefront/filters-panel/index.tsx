import { Checkbox, Slider } from 'antd';
import { useTranslation } from 'react-i18next';
import { ChipGroup } from '@/components/global/chip-group';
import { CustomAntdSearchInput } from '@/components/global/custom-antd-search-input';
import { CATALOG_MAX_PRICE } from '@/constants/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import { useFiltersPanel, type FiltersPanelProps } from './helper';
import {
  CategoryCount,
  CategoryList,
  CategoryRow,
  EmptyHint,
  Group,
  GroupTitle,
  Panel,
  RangeLabels,
} from './styled';

const PRICE_STEP = 500;

export function FiltersPanel(props: FiltersPanelProps) {
  const { minPrice, maxPrice, selectedTags, onPriceRangeChange, onTagToggle } =
    props;
  const { t } = useTranslation();
  const panel = useFiltersPanel(props);

  return (
    <Panel>
      <Group>
        <GroupTitle>{t('storefront.shopPriceRange')}</GroupTitle>
        <ChipGroup
          label={t('storefront.shopPriceRange')}
          options={panel.budgetOptions}
          value={panel.budget}
          onChange={panel.setBudget}
          wrap
        />
        <div>
          <Slider
            range
            min={0}
            max={CATALOG_MAX_PRICE}
            step={PRICE_STEP}
            value={[minPrice, maxPrice]}
            onChange={([min, max]) => onPriceRangeChange(min, max)}
            tooltip={{ open: false }}
            ariaLabelForHandle={[
              t('storefront.shopMinPrice'),
              t('storefront.shopMaxPrice'),
            ]}
          />
          <RangeLabels>
            <span>{formatPrice(minPrice)}</span>
            <span>
              {formatPrice(maxPrice)}
              {maxPrice >= CATALOG_MAX_PRICE ? '+' : ''}
            </span>
          </RangeLabels>
        </div>
      </Group>

      <Group>
        <GroupTitle>{t('storefront.shopTags')}</GroupTitle>
        {panel.isSearchable && (
          <CustomAntdSearchInput
            value={panel.categorySearch}
            onChange={panel.setCategorySearch}
            placeholder={t('storefront.shopFilterCategoriesPlaceholder')}
          />
        )}
        {panel.categories.length === 0 ? (
          <EmptyHint>{t('storefront.shopNoCategories')}</EmptyHint>
        ) : (
          <CategoryList>
            {panel.categories.map(category => (
              <CategoryRow key={category.id}>
                <Checkbox
                  checked={selectedTags.includes(category.name)}
                  onChange={() => onTagToggle(category.name)}
                >
                  {category.name}
                </Checkbox>
                {category.serviceCount > 0 && (
                  <CategoryCount>{category.serviceCount}</CategoryCount>
                )}
              </CategoryRow>
            ))}
          </CategoryList>
        )}
      </Group>
    </Panel>
  );
}
