import { Button } from 'antd';
import { Pencil } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import type { ApiPackage } from '@/services/vendorService';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  Card,
  CardActions,
  Contents,
  PackageName,
  PriceLabel,
  PriceRow,
  PriceValue,
  SavingsBadge,
  VisibilityLabel,
  VisibilityRow,
} from './styled';

interface PackageCardProps {
  pkg: ApiPackage;
  /** What the visibility label says while the package is switched on. */
  activeLabel: string;
  toggling: boolean;
  onToggle: (pkg: ApiPackage) => void;
  onEdit: (pkg: ApiPackage) => void;
}

export function PackageCard({
  pkg,
  activeLabel,
  toggling,
  onToggle,
  onEdit,
}: PackageCardProps) {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();

  return (
    <Card $palette={palette}>
      <PackageName $palette={palette}>{pkg.name}</PackageName>
      <Contents $palette={palette}>
        {t('vendor.packageServiceCount', { count: pkg.service_ids.length })}
      </Contents>
      <PriceRow>
        <PriceLabel $palette={palette}>
          {t('vendor.individualTotal')}
        </PriceLabel>
        <PriceValue>{formatPrice(Number(pkg.individual_total))}</PriceValue>
      </PriceRow>
      <PriceRow>
        <PriceLabel $palette={palette}>{t('vendor.packagePrice')}</PriceLabel>
        <PriceValue>{formatPrice(Number(pkg.price))}</PriceValue>
      </PriceRow>
      <PriceRow>
        <PriceLabel $palette={palette}>{t('vendor.customerPrice')}</PriceLabel>
        <PriceValue $emphasis>
          {formatPrice(Number(pkg.customer_price))}
        </PriceValue>
      </PriceRow>
      {Number(pkg.savings) > 0 && (
        <SavingsBadge>
          {t('vendor.savings')}: {formatPrice(Number(pkg.savings))}
        </SavingsBadge>
      )}
      <VisibilityRow>
        <VisibilityLabel $live={pkg.is_active}>
          {pkg.is_active ? activeLabel : t('vendor.packageHidden')}
        </VisibilityLabel>
        <CardActions>
          <Button icon={<Pencil size={14} />} onClick={() => onEdit(pkg)}>
            {t('vendor.edit')}
          </Button>
          <Button loading={toggling} onClick={() => onToggle(pkg)}>
            {pkg.is_active
              ? t('vendor.packageHide')
              : t('vendor.packagePublish')}
          </Button>
        </CardActions>
      </VisibilityRow>
    </Card>
  );
}
