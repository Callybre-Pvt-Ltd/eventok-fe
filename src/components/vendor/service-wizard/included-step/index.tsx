import { Button, Input, Select } from 'antd';
import { Plus, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { STRUCTURED_ITEM_PRESETS } from '@/constants/servicePresets';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { WizardStepIntro } from '../step-intro';
import { FieldHint } from '../step-intro/styled';
import { useIncludedStep } from './helper';
import {
  AddItemForm,
  IncludedBuilderWrap,
  PresetChip,
  PresetChipGrid,
  PresetGroup,
  PresetGroupLabel,
  StructuredItemList,
  StructuredItemRow,
} from './styled';

export function IncludedStep({ wizard }: { wizard: ServiceWizard }) {
  const { t } = useTranslation();
  const list = useIncludedStep(wizard);

  return (
    <>
      <WizardStepIntro
        title={t('vendor.wizard_includedTitle')}
        lead={t('vendor.wizard_includedLead')}
      />

      <IncludedBuilderWrap>
        <PresetGroup>
          <PresetGroupLabel>{t('vendor.wizard_quickAdd')}</PresetGroupLabel>
          <PresetChipGrid>
            {STRUCTURED_ITEM_PRESETS.map(preset => {
              const added = list.hasItem(preset.name);
              return (
                <PresetChip
                  key={preset.name}
                  type="button"
                  aria-pressed={added}
                  $active={added}
                  onClick={() => list.togglePreset(preset)}
                >
                  {added ? '✓' : '+'} {preset.name} ({preset.quantity})
                </PresetChip>
              );
            })}
          </PresetChipGrid>
        </PresetGroup>

        <PresetGroup>
          <PresetGroupLabel>{t('vendor.wizard_customItem')}</PresetGroupLabel>
          <AddItemForm>
            <Input
              value={list.name}
              onChange={event => list.setName(event.target.value)}
              onPressEnter={list.addCustom}
              maxLength={SERVICE_LIMITS.itemName}
              placeholder={t('vendor.wizard_itemName')}
            />
            <Input
              value={list.quantity}
              onChange={event => list.setQuantity(event.target.value)}
              onPressEnter={list.addCustom}
              maxLength={SERVICE_LIMITS.itemMeta}
              placeholder={t('vendor.wizard_itemQuantity')}
            />
            <Select
              value={list.category}
              onChange={list.setCategory}
              options={list.categoryOptions}
              aria-label={t('vendor.wizard_itemCategory')}
            />
            <Button
              type="primary"
              icon={<Plus size={14} />}
              onClick={list.addCustom}
              disabled={!list.name.trim()}
            >
              {t('vendor.wizard_addItem')}
            </Button>
          </AddItemForm>
        </PresetGroup>

        <PresetGroup>
          <PresetGroupLabel>
            {t('vendor.wizard_itemsShown', {
              count: list.items.length,
              max: list.maxItems,
            })}
          </PresetGroupLabel>
          {list.items.length > 0 ? (
            <StructuredItemList>
              {list.items.map((item, index) => (
                <StructuredItemRow key={index}>
                  <Select
                    aria-label={t('vendor.wizard_itemCategory')}
                    value={item.category ?? ''}
                    onChange={value =>
                      list.updateItem(index, { category: value || null })
                    }
                    options={list.rowCategoryOptions(item.category)}
                  />
                  <Input
                    aria-label={t('vendor.wizard_itemName')}
                    status={item.name.trim() ? undefined : 'error'}
                    value={item.name}
                    maxLength={SERVICE_LIMITS.itemName}
                    onChange={event =>
                      list.updateItem(index, { name: event.target.value })
                    }
                    placeholder={t('vendor.wizard_itemName')}
                  />
                  <Input
                    aria-label={t('vendor.wizard_itemQuantity')}
                    value={item.quantity ?? ''}
                    maxLength={SERVICE_LIMITS.itemMeta}
                    onChange={event =>
                      list.updateItem(index, {
                        quantity: event.target.value || null,
                      })
                    }
                    placeholder={t('vendor.wizard_itemQuantity')}
                  />
                  <Button
                    type="text"
                    icon={<X size={16} />}
                    aria-label={t('vendor.wizard_removeItem', {
                      item: item.name,
                    })}
                    onClick={() => list.removeItem(index)}
                  />
                </StructuredItemRow>
              ))}
            </StructuredItemList>
          ) : (
            <FieldHint>{t('vendor.wizard_itemsEmpty')}</FieldHint>
          )}
        </PresetGroup>
      </IncludedBuilderWrap>
    </>
  );
}
