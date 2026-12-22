import { Button, Drawer, Popconfirm } from 'antd';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { AdminStatusBadge } from '@/components/ui/admin-table';
import { Section, SectionLabel } from '@/components/ui/form-modal';
import type { AdminApiService } from '@/services/vendorService';
import { formatRupees } from '@/utils/admin/format';
import { useServiceDrawer } from './helper';
import {
  BulletList,
  Description,
  DrawerBody,
  FooterActions,
  Gallery,
  GalleryImage,
  Heading,
  ItemTitle,
  LineRow,
  MutedText,
} from './styled';

interface ServiceDrawerProps {
  service: AdminApiService;
  categoryName?: string;
  onClose: () => void;
}

export function ServiceDrawer({
  service,
  categoryName,
  onClose,
}: ServiceDrawerProps) {
  const { t } = useTranslation();
  const { images, addons, actions, run, pendingAction, lists } =
    useServiceDrawer(service, onClose);

  return (
    <Drawer
      open
      onClose={onClose}
      size={560}
      styles={{ wrapper: { maxWidth: '100vw' } }}
      title={t('admin.serviceDetails')}
      footer={
        actions.length > 0 && (
          <FooterActions>
            {actions.map(action => (
              <Popconfirm
                key={action}
                title={t(`admin.serviceActions.${action}.title`)}
                description={t(`admin.serviceActions.${action}.prompt`)}
                okText={t(`admin.serviceActions.${action}.label`)}
                cancelText={t('admin.cancel')}
                onConfirm={() => run(action)}
                disabled={pendingAction !== null}
              >
                <Button
                  danger={action === 'delete'}
                  loading={pendingAction === action}
                  disabled={pendingAction !== null}
                >
                  {t(`admin.serviceActions.${action}.label`)}
                </Button>
              </Popconfirm>
            ))}
          </FooterActions>
        )
      }
    >
      <DrawerBody>
        <Heading>
          <ItemTitle>{service.title}</ItemTitle>
          <AdminStatusBadge
            status={service.status}
            label={t(`admin.statuses.${service.status.toLowerCase()}`)}
          />
          <MutedText>
            {[service.vendor_name, categoryName].filter(Boolean).join(' · ')}
          </MutedText>
          {service.description && (
            <Description>{service.description}</Description>
          )}
        </Heading>

        <Section>
          <SectionLabel>{t('admin.servicePhotos')}</SectionLabel>
          {images.isLoading ? (
            <LoadingState />
          ) : images.error ? (
            <ErrorState
              message={images.error.message}
              onRetry={() => void images.refetch()}
            />
          ) : images.data?.length ? (
            <Gallery>
              {images.data.map(image => (
                <GalleryImage
                  key={image.id}
                  src={image.image_url}
                  alt={service.title}
                  loading="lazy"
                />
              ))}
            </Gallery>
          ) : (
            <MutedText>{t('admin.serviceNoPhotos')}</MutedText>
          )}
        </Section>

        <Section>
          <SectionLabel>{t('admin.servicePricing')}</SectionLabel>
          <LineRow>
            <span>{t('admin.vendorPrice')}</span>
            <span>{formatRupees(service.starting_price)}</span>
          </LineRow>
          {service.commission_amount !== undefined && (
            <LineRow>
              <span>{t('admin.payoutCommission')}</span>
              <span>{formatRupees(service.commission_amount)}</span>
            </LineRow>
          )}
          {service.customer_price !== undefined && (
            <LineRow $strong>
              <span>{t('admin.customerPrice')}</span>
              <span>{formatRupees(service.customer_price)}</span>
            </LineRow>
          )}
        </Section>

        {lists.map(list => (
          <Section key={list.title}>
            <SectionLabel>{list.title}</SectionLabel>
            <BulletList>
              {list.items?.map(item => (
                <li key={item}>{item}</li>
              ))}
            </BulletList>
          </Section>
        ))}

        <Section>
          <SectionLabel>{t('admin.serviceAddons')}</SectionLabel>
          {addons.isLoading ? (
            <LoadingState />
          ) : addons.error ? (
            <ErrorState
              message={addons.error.message}
              onRetry={() => void addons.refetch()}
            />
          ) : addons.data?.length ? (
            addons.data.map(addon => (
              <LineRow key={addon.id}>
                <span>{addon.name}</span>
                <span>{formatRupees(addon.price)}</span>
              </LineRow>
            ))
          ) : (
            <MutedText>{t('admin.serviceNoAddons')}</MutedText>
          )}
        </Section>
      </DrawerBody>
    </Drawer>
  );
}
