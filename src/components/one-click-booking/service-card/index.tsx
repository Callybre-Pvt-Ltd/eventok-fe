import { Button, Checkbox, Input } from 'antd';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { FormField } from '@/components/checkout/form-field';
import { Muted } from '@/components/one-click-booking/shared/styled';
import type { ApiServiceAddon } from '@/services/marketplaceService';
import type { CatalogService } from '@/types/catalog';
import type { OneClickSelection } from '@/types/one-click-booking';
import { formatPrice } from '@/utils/storefront/pricing';
import { photoProps } from '@/utils/images';
import {
  AddonRow,
  Body,
  Card,
  Extras,
  ExtrasToggle,
  Foot,
  Included,
  Name,
  NoPhoto,
  Photo,
} from './styled';

interface ServiceCardProps {
  service: CatalogService;
  /** The customer's pick of this service, if they made one. */
  picked?: OneClickSelection;
  addons: ApiServiceAddon[];
  expanded: boolean;
  onToggle: (service: CatalogService) => void;
  onToggleExpanded: (serviceId: string) => void;
  onToggleAddon: (serviceId: string, addon: ApiServiceAddon) => void;
  onNotesChange: (key: string, notes: string) => void;
}

export function ServiceCard({
  service,
  picked,
  addons,
  expanded,
  onToggle,
  onToggleExpanded,
  onToggleAddon,
  onNotesChange,
}: ServiceCardProps) {
  const { t } = useTranslation();
  const notesId = `planner-notes-${service.id}`;
  const included = service.whatsIncluded.slice(0, 3).map(item => item.label);
  const ToggleIcon = expanded ? ChevronUp : ChevronDown;

  return (
    <Card $selected={Boolean(picked)}>
      {service.images[0] ? (
        <Photo
          {...photoProps(service.images[0], 'card')}
          alt={service.title}
          loading="lazy"
        />
      ) : (
        <NoPhoto>{t('storefront.noPhoto')}</NoPhoto>
      )}
      <Body>
        {service.tags[0] && <Muted>{service.tags[0]}</Muted>}
        <Name>{service.title}</Name>
        {(included.length > 0 || service.description) && (
          <Included>
            {included.length > 0 ? included.join(' · ') : service.description}
          </Included>
        )}
        <Foot>
          <span>{formatPrice(service.price)}</span>
          <Button
            type={picked ? 'default' : 'primary'}
            aria-label={t(picked ? 'planner.removeNamed' : 'planner.addNamed', {
              name: service.title,
            })}
            onClick={() => onToggle(service)}
          >
            {t(picked ? 'planner.remove' : 'storefront.add')}
          </Button>
        </Foot>

        {picked && (
          <ExtrasToggle
            type="button"
            aria-expanded={expanded}
            onClick={() => onToggleExpanded(service.id)}
          >
            {picked.addons.length > 0
              ? t('planner.extrasChosen', { count: picked.addons.length })
              : t('planner.extras')}
            <ToggleIcon size={16} aria-hidden="true" />
          </ExtrasToggle>
        )}

        {picked && expanded && (
          <Extras>
            {addons.map(addon => (
              <AddonRow key={addon.id}>
                <Checkbox
                  checked={picked.addons.some(a => a.addonId === addon.id)}
                  onChange={() => onToggleAddon(service.id, addon)}
                >
                  {addon.name}
                </Checkbox>
                <span>+{formatPrice(Number(addon.price) || 0)}</span>
              </AddonRow>
            ))}
            <FormField
              label={t('storefront.checkoutNotes')}
              optionalLabel={t('storefront.optional')}
              htmlFor={notesId}
            >
              <Input
                id={notesId}
                value={picked.notes}
                onChange={event =>
                  onNotesChange(picked.key, event.target.value)
                }
                placeholder={t('planner.serviceNoteHint')}
              />
            </FormField>
          </Extras>
        )}
      </Body>
    </Card>
  );
}
