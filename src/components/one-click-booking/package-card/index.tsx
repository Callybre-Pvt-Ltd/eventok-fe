import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { StatusBadge } from '@/components/customer-bookings/booking-card/styled';
import { ItemThumb } from '@/components/one-click-booking/item-thumb';
import {
  Line,
  Muted,
  Total,
} from '@/components/one-click-booking/shared/styled';
import { ENV } from '@/config/env';
import type { SmartPackage } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  Buttons,
  Card,
  Foot,
  Item,
  Items,
  ItemsTitle,
  ItemText,
  Name,
} from './styled';

interface PackageCardProps {
  pkg: SmartPackage;
  /** Null when the customer gave no budget. */
  inBudget: boolean | null;
  selected: boolean;
  onSelect: (pkg: SmartPackage, customize: boolean) => void;
}

export function PackageCard({
  pkg,
  inBudget,
  selected,
  onSelect,
}: PackageCardProps) {
  const { t } = useTranslation();
  const savings = Number(pkg.savings) || 0;

  return (
    <Card $selected={selected}>
      <div>
        <Name>{pkg.name}</Name>
        <Muted>{pkg.description}</Muted>
      </div>

      <div>
        <ItemsTitle>
          {t('planner.packageIncludes', { count: pkg.services.length })}
        </ItemsTitle>
        <Items>
          {pkg.services.map(service => (
            <Item key={service.service_id}>
              <ItemThumb
                imageUrl={service.image_url}
                title={service.slot_label}
              />
              <ItemText>
                {service.title}
                <Muted>{service.slot_label}</Muted>
              </ItemText>
              <span>{formatPrice(Number(service.customer_price) || 0)}</span>
            </Item>
          ))}
        </Items>
      </div>

      <Foot>
        <Line>
          <div>
            <Muted>{t('planner.packageTotal')}</Muted>
            <Total>{formatPrice(Number(pkg.estimated_total) || 0)}</Total>
            {ENV.paymentsEnabled && (
              <Muted>
                {t('planner.bookingAmount')}:{' '}
                {formatPrice(Number(pkg.advance_amount) || 0)}
              </Muted>
            )}
          </div>
          <div>
            {savings > 0 && (
              <StatusBadge $tone="positive">
                {t('planner.save', { amount: formatPrice(savings) })}
              </StatusBadge>
            )}
            {inBudget !== null && (
              <Muted>
                {t(inBudget ? 'planner.inBudget' : 'planner.aboveBudget')}
              </Muted>
            )}
          </div>
        </Line>
        <Buttons>
          <Button size="large" onClick={() => onSelect(pkg, true)}>
            {t('planner.customise')}
          </Button>
          <Button
            type="primary"
            size="large"
            onClick={() => onSelect(pkg, false)}
          >
            {t(selected ? 'planner.keepPackage' : 'planner.choosePackage')}
          </Button>
        </Buttons>
      </Foot>
    </Card>
  );
}
