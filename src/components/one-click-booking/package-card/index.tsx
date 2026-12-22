import { Button, Tag } from 'antd';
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
  ItemText,
  Name,
  TopRow,
} from './styled';

interface PackageCardProps {
  pkg: SmartPackage;
  onSelect: (pkg: SmartPackage, customize: boolean) => void;
}

export function PackageCard({ pkg, onSelect }: PackageCardProps) {
  const { t } = useTranslation();
  const savings = Number(pkg.savings) || 0;

  return (
    <Card>
      <div>
        <TopRow>
          <Tag color="orange">{pkg.badge}</Tag>
          <Muted>{pkg.recommended_guests}</Muted>
        </TopRow>
        <Name>{pkg.name}</Name>
        <Muted>{pkg.description}</Muted>
      </div>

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

      <Foot>
        <Line>
          <div>
            <Total>{formatPrice(Number(pkg.estimated_total) || 0)}</Total>
            <Muted>
              {t('planner.serviceCount', { count: pkg.services.length })}
              {' · '}
              {t('planner.vendorCount', { count: pkg.vendor_partner_count })}
            </Muted>
          </div>
          <div>
            {savings > 0 && (
              <StatusBadge $tone="positive">
                {t('planner.save', { amount: formatPrice(savings) })}
              </StatusBadge>
            )}
            {ENV.paymentsEnabled && (
              <Muted>
                {t('planner.bookingAmount')}:{' '}
                {formatPrice(Number(pkg.advance_amount) || 0)}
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
            {t('planner.choosePackage')}
          </Button>
        </Buttons>
      </Foot>
    </Card>
  );
}
