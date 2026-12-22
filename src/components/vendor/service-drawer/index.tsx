import { Button, Drawer } from 'antd';
import { Pencil } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PriceBreakdown } from '@/components/vendor/price-breakdown';
import { StatusIndicator } from '@/components/vendor/service-list/styled';
import type { VendorApiService } from '@/services/vendorService';
import { useServiceDetails } from './helper';
import {
  DrawerImageGrid,
  DrawerList,
  DrawerSection,
  DrawerSectionTitle,
  DrawerText,
  DrawerThumb,
} from './styled';

interface ServiceDrawerProps {
  service: VendorApiService | null;
  liveLabel: string;
  onClose: () => void;
  onEdit: (serviceId: string) => void;
}

export function ServiceDrawer({
  service,
  liveLabel,
  onClose,
  onEdit,
}: ServiceDrawerProps) {
  const { t } = useTranslation();

  return (
    <Drawer
      title={service?.title}
      open={Boolean(service)}
      onClose={onClose}
      size={520}
      extra={
        service && (
          <Button
            type="primary"
            icon={<Pencil size={13} />}
            onClick={() => onEdit(service.id)}
          >
            {t('vendor.edit')}
          </Button>
        )
      }
    >
      {service && <ServiceDetails service={service} liveLabel={liveLabel} />}
    </Drawer>
  );
}

function ServiceDetails({
  service,
  liveLabel,
}: {
  service: VendorApiService;
  liveLabel: string;
}) {
  const { t } = useTranslation();
  const view = useServiceDetails(service);
  const lists = [
    { title: t('vendor.wizard_includedTitle'), lines: view.included },
    { title: t('vendor.wizard_goodToKnow'), lines: view.goodToKnow },
    { title: t('vendor.wizard_cancellation'), lines: view.policies },
  ];

  return (
    <>
      <DrawerSection>
        <DrawerSectionTitle>{t('vendor.status')}</DrawerSectionTitle>
        <StatusIndicator $status={service.status}>
          {service.status === 'PUBLISHED'
            ? liveLabel
            : t(`vendor.serviceStatus_${service.status}`)}
        </StatusIndicator>
      </DrawerSection>

      {view.photos.length > 0 && (
        <DrawerSection>
          <DrawerSectionTitle>
            {t('vendor.photosCount', { count: view.photos.length })}
          </DrawerSectionTitle>
          <DrawerImageGrid>
            {view.photos.map(photo => (
              <DrawerThumb key={photo.id} src={photo.image_url} alt="" />
            ))}
          </DrawerImageGrid>
        </DrawerSection>
      )}

      <DrawerSection>
        <DrawerSectionTitle>{t('vendor.price')}</DrawerSectionTitle>
        <PriceBreakdown pricing={view.pricing} />
      </DrawerSection>

      <DrawerSection>
        <DrawerSectionTitle>
          {t('vendor.wizard_description')}
        </DrawerSectionTitle>
        <DrawerText>
          {service.description || t('vendor.noDescription')}
        </DrawerText>
      </DrawerSection>

      {lists.map(({ title, lines }) => (
        <DrawerSection key={title}>
          <DrawerSectionTitle>{title}</DrawerSectionTitle>
          {lines.length > 0 ? (
            <DrawerList>
              {lines.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </DrawerList>
          ) : (
            <DrawerText>{t('vendor.wizard_notAdded')}</DrawerText>
          )}
        </DrawerSection>
      ))}
    </>
  );
}
