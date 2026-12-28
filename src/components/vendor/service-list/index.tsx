import { Button, Dropdown } from 'antd';
import {
  Eye,
  ImageIcon,
  MoreVertical,
  PauseCircle,
  Pencil,
  PlayCircle,
  Trash2,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { VendorApiService } from '@/services/vendorService';
import type { Category } from '@/types';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  describeService,
  useServiceCovers,
  type ServiceActions,
} from './helper';
import {
  ActionCell,
  CategoryTag,
  DateText,
  PriceBlock,
  PriceCustomer,
  PriceMain,
  ServiceInfo,
  ServiceRow,
  ServiceSubtext,
  ServiceTableHeader,
  ServiceTableWrap,
  ServiceTitleText,
  StatusIndicator,
  Thumbnail,
} from './styled';

interface ServiceListProps {
  services: VendorApiService[];
  categories: Category[];
  liveLabel: string;
  actions: ServiceActions;
}

export function ServiceList({
  services,
  categories,
  liveLabel,
  actions,
}: ServiceListProps) {
  const { t } = useTranslation();
  const covers = useServiceCovers(services);

  return (
    <ServiceTableWrap>
      <ServiceTableHeader>
        <div>{t('vendor.photo')}</div>
        <div>{t('vendor.service')}</div>
        <div>{t('vendor.category')}</div>
        <div>{t('vendor.price')}</div>
        <div>{t('vendor.status')}</div>
        <div data-optional>{t('vendor.created')}</div>
        <div />
      </ServiceTableHeader>

      {services.map((service, index) => {
        const view = describeService(service);
        const category = categories.find(c => c.id === service.category_id);
        return (
          <ServiceRow key={service.id} onClick={() => actions.open(service)}>
            <Thumbnail>
              {covers[index] ? (
                <img src={covers[index]} alt="" loading="lazy" />
              ) : (
                <ImageIcon size={20} />
              )}
            </Thumbnail>
            <ServiceInfo>
              <ServiceTitleText title={service.title}>
                {service.title}
              </ServiceTitleText>
              <ServiceSubtext>
                {view.includedCount > 0
                  ? t('vendor.includedCount', { count: view.includedCount })
                  : service.description || t('vendor.noDescription')}
              </ServiceSubtext>
            </ServiceInfo>
            <div>{category && <CategoryTag>{category.name}</CategoryTag>}</div>
            <PriceBlock>
              <PriceMain>
                {formatPrice(Number(service.starting_price))}
              </PriceMain>
              <PriceCustomer>
                {t('vendor.customerPays', {
                  amount: formatPrice(view.customerPrice),
                })}
              </PriceCustomer>
            </PriceBlock>
            <div>
              <StatusIndicator $status={service.status}>
                {view.isLive
                  ? liveLabel
                  : t(`vendor.serviceStatus_${service.status}`)}
              </StatusIndicator>
            </div>
            <div data-optional>
              <DateText>{view.createdOn}</DateText>
            </div>
            <ActionCell onClick={event => event.stopPropagation()}>
              <Dropdown
                trigger={['click']}
                placement="bottomRight"
                menu={{
                  items: [
                    {
                      key: 'view',
                      icon: <Eye size={14} />,
                      label: t('vendor.viewDetails'),
                      onClick: () => actions.open(service),
                    },
                    {
                      key: 'edit',
                      icon: <Pencil size={14} />,
                      label: t('vendor.edit'),
                      onClick: () => actions.edit(service.id),
                    },
                    ...(view.canToggle
                      ? [
                          {
                            key: 'toggle',
                            icon: view.isLive ? (
                              <PauseCircle size={14} />
                            ) : (
                              <PlayCircle size={14} />
                            ),
                            label: view.isLive
                              ? t('vendor.unpublish')
                              : t('vendor.publish'),
                            onClick: () => actions.toggle(service),
                          },
                        ]
                      : []),
                    { type: 'divider' as const },
                    {
                      key: 'delete',
                      icon: <Trash2 size={14} />,
                      danger: true,
                      label: t('vendor.deleteService'),
                      onClick: () => actions.remove(service),
                    },
                  ],
                }}
              >
                <Button
                  type="text"
                  loading={actions.busyId === service.id}
                  icon={<MoreVertical size={16} />}
                  aria-label={t('vendor.serviceOptions', {
                    name: service.title,
                  })}
                />
              </Dropdown>
            </ActionCell>
          </ServiceRow>
        );
      })}
    </ServiceTableWrap>
  );
}
