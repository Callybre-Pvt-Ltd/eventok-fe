import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import { useListBuilder } from './helper';
import {
  AddButton,
  AddInput,
  AddRow,
  Bullet,
  Empty,
  Hint,
  Label,
  List,
  RemoveButton,
  Row,
  RowButton,
  RowInput,
  Wrap,
} from './styled';

interface ListBuilderProps {
  label: string;
  hint: string;
  placeholder: string;
  emptyText: string;
  items: string[];
  maxItems?: number;
  onChange: (next: string[]) => void;
}

/** Free-text list: type a line, press + (or Enter), reorder or edit any line after. */
export function ListBuilder({
  label,
  hint,
  placeholder,
  emptyText,
  items,
  maxItems = SERVICE_LIMITS.listItems,
  onChange,
}: ListBuilderProps) {
  const { t } = useTranslation();
  const builder = useListBuilder({ items, maxItems, onChange });

  return (
    <Wrap>
      <Label>{label}</Label>
      <Hint>
        {builder.isDuplicate
          ? t('vendor.wizard_alreadyListed', { item: builder.draft.trim() })
          : builder.isFull
          ? t('vendor.wizard_listFull', { max: maxItems })
          : hint}
      </Hint>

      <AddRow>
        <AddInput
          value={builder.draft}
          onChange={event => builder.setDraft(event.target.value)}
          onKeyDown={builder.onAddKeyDown}
          placeholder={placeholder}
          maxLength={SERVICE_LIMITS.listItem}
          aria-label={label}
        />
        <AddButton
          type="button"
          onClick={builder.add}
          disabled={!builder.canAdd}
          aria-label={t('vendor.wizard_addTo', { label })}
        >
          <Plus size={18} strokeWidth={2.6} />
        </AddButton>
      </AddRow>

      {items.length === 0 ? (
        <Empty>{emptyText}</Empty>
      ) : (
        <List>
          {items.map((item, index) => (
            <Row key={index}>
              <Bullet>{index + 1}</Bullet>
              <RowInput
                value={item}
                onChange={event => builder.update(index, event.target.value)}
                onBlur={() => builder.commit(index)}
                maxLength={SERVICE_LIMITS.listItem}
                aria-label={t('vendor.wizard_lineLabel', {
                  label,
                  number: index + 1,
                })}
              />
              <RowButton
                type="button"
                onClick={() => builder.move(index, -1)}
                disabled={index === 0}
                aria-label={t('vendor.wizard_moveUp')}
              >
                <ChevronUp size={15} />
              </RowButton>
              <RowButton
                type="button"
                onClick={() => builder.move(index, 1)}
                disabled={index === items.length - 1}
                aria-label={t('vendor.wizard_moveDown')}
              >
                <ChevronDown size={15} />
              </RowButton>
              <RemoveButton
                type="button"
                onClick={() => builder.remove(index)}
                aria-label={t('vendor.wizard_removeLine')}
              >
                <Trash2 size={15} />
              </RemoveButton>
            </Row>
          ))}
        </List>
      )}
    </Wrap>
  );
}
