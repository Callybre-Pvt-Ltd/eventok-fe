import { Check, Minus, Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { CartAddonSelection } from '@/types/catalog';
import { formatPrice } from '@/utils/storefront/pricing';
import { usePdpAddons } from './helper';
import {
  CheckBox,
  Description,
  List,
  Name,
  Price,
  RightControls,
  Row,
  RowMain,
  RowToggle,
  StepBtn,
  StepCount,
  Stepper,
  Subtitle,
  Title,
  Wrap,
} from './styled';

interface PdpAddonsProps {
  serviceId: string;
  selectedAddons?: CartAddonSelection[];
  onChangeAddons?: (next: CartAddonSelection[]) => void;
}

/** Optional extras the vendor attached to this service — interactive when wired to booking state. */
export function PdpAddons({
  serviceId,
  selectedAddons = [],
  onChangeAddons,
}: PdpAddonsProps) {
  const { t } = useTranslation();
  const { addons } = usePdpAddons(serviceId);

  if (!addons.length) return null;

  const interactive = Boolean(onChangeAddons);

  const toggleAddon = (addon: {
    id: string;
    name: string;
    price: string | number;
  }) => {
    if (!onChangeAddons) return;
    const exists = selectedAddons.find(item => item.addonId === addon.id);
    if (exists) {
      onChangeAddons(selectedAddons.filter(item => item.addonId !== addon.id));
    } else {
      onChangeAddons([
        ...selectedAddons,
        {
          addonId: addon.id,
          name: addon.name,
          unitPrice: Number(addon.price) || 0,
          quantity: 1,
        },
      ]);
    }
  };

  const setQty = (addonId: string, delta: number) => {
    if (!onChangeAddons) return;
    const next = selectedAddons
      .map(item =>
        item.addonId === addonId
          ? { ...item, quantity: Math.min(10, item.quantity + delta) }
          : item,
      )
      .filter(item => item.quantity > 0);
    onChangeAddons(next);
  };

  return (
    <Wrap>
      <Title>{t('storefront.addonsTitle')}</Title>
      <Subtitle>
        {interactive
          ? 'Not included in base package — tick any optional extras to add their cost to your booking.'
          : t('storefront.addonsSubtitle')}
      </Subtitle>
      <List>
        {addons.map(addon => {
          const picked = selectedAddons.find(item => item.addonId === addon.id);
          const unitPrice = Number(addon.price) || 0;
          return (
            <Row key={addon.id} $selected={Boolean(picked)}>
              {interactive ? (
                <RowToggle
                  type="button"
                  onClick={() => toggleAddon(addon)}
                  aria-pressed={Boolean(picked)}
                >
                  <CheckBox $checked={Boolean(picked)}>
                    {picked ? <Check size={11} strokeWidth={3} /> : null}
                  </CheckBox>
                  <RowMain>
                    <Name>{addon.name}</Name>
                    {addon.description && (
                      <Description>{addon.description}</Description>
                    )}
                  </RowMain>
                </RowToggle>
              ) : (
                <RowMain>
                  <Name>{addon.name}</Name>
                  {addon.description && (
                    <Description>{addon.description}</Description>
                  )}
                </RowMain>
              )}

              <RightControls>
                {interactive && picked ? (
                  <Stepper>
                    <StepBtn
                      type="button"
                      aria-label={`Decrease ${addon.name}`}
                      onClick={() => setQty(addon.id, -1)}
                    >
                      <Minus size={11} />
                    </StepBtn>
                    <StepCount>{picked.quantity}</StepCount>
                    <StepBtn
                      type="button"
                      aria-label={`Increase ${addon.name}`}
                      onClick={() => setQty(addon.id, 1)}
                    >
                      <Plus size={11} />
                    </StepBtn>
                  </Stepper>
                ) : null}
                <Price>
                  + {formatPrice(unitPrice * (picked?.quantity ?? 1))}
                </Price>
              </RightControls>
            </Row>
          );
        })}
      </List>
    </Wrap>
  );
}
