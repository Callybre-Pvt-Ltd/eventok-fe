import { useState } from 'react';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import {
  ITEM_CATEGORY_OPTIONS,
  type IncludedItemPreset,
} from '@/constants/servicePresets';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import type { IncludedItem } from '@/types/catalog';

const MAX_ITEMS = SERVICE_LIMITS.listItems;

const sameName = (item: IncludedItem, name: string) =>
  item.name.trim().toLowerCase() === name.trim().toLowerCase();

export function useIncludedStep(wizard: ServiceWizard) {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState<string>(ITEM_CATEGORY_OPTIONS[0]);
  const items = wizard.values.includedItems;

  const setItems = (includedItems: IncludedItem[]) =>
    wizard.update({ includedItems });
  const hasItem = (itemName: string) =>
    items.some(item => sameName(item, itemName));

  const add = (item: IncludedItem): boolean => {
    if (items.length >= MAX_ITEMS) {
      message.warning(t('vendor.wizard_listFull', { max: MAX_ITEMS }));
      return false;
    }
    setItems([...items, item]);
    return true;
  };

  return {
    items,
    maxItems: MAX_ITEMS,
    hasItem,
    togglePreset: (preset: IncludedItemPreset) => {
      if (hasItem(preset.name)) {
        setItems(items.filter(item => !sameName(item, preset.name)));
      } else {
        add({ ...preset });
      }
    },
    name,
    setName,
    quantity,
    setQuantity,
    category,
    setCategory,
    addCustom: () => {
      const clean = name.trim();
      if (!clean) return;
      if (hasItem(clean)) {
        message.warning(t('vendor.wizard_alreadyListed', { item: clean }));
        return;
      }
      if (add({ name: clean, quantity: quantity.trim() || null, category })) {
        setName('');
        setQuantity('');
      }
    },
    updateItem: (index: number, patch: Partial<IncludedItem>) =>
      setItems(
        items.map((item, i) => (i === index ? { ...item, ...patch } : item)),
      ),
    removeItem: (index: number) =>
      setItems(items.filter((_, i) => i !== index)),
    categoryOptions: ITEM_CATEGORY_OPTIONS.map(value => ({
      value: value as string,
      label: value as string,
    })),
    // A category saved outside the standard list must stay visible.
    rowCategoryOptions: (current?: string | null) =>
      [
        ...new Set([
          '',
          ...ITEM_CATEGORY_OPTIONS,
          ...(current ? [current] : []),
        ]),
      ].map(value => ({
        value,
        label: value || t('vendor.wizard_itemGeneral'),
      })),
  };
}
