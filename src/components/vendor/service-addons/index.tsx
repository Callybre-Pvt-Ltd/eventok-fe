import { Button, Input, InputNumber, Popconfirm, Switch } from 'antd';
import { Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ErrorState } from '@/components/global/error-state';
import { SERVICE_LIMITS } from '@/constants/vendor-services';
import { formatPrice } from '@/utils/storefront/pricing';
import { useServiceAddons } from './helper';
import {
  AddForm,
  AddFormRow,
  AddonActions,
  AddonDesc,
  AddonInfo,
  AddonList,
  AddonName,
  AddonPrice,
  AddonRow,
  CommissionNotice,
  EmptyAddons,
  Wrap,
} from './styled';

interface ServiceAddonsProps {
  serviceId: string;
}

export function ServiceAddons({ serviceId }: ServiceAddonsProps) {
  const { t } = useTranslation();
  const {
    addons,
    isLoading,
    isError,
    refetch,
    name,
    setName,
    description,
    setDescription,
    price,
    setPrice,
    createMutation,
    toggleMutation,
    deleteMutation,
    canSubmit,
  } = useServiceAddons(serviceId);

  return (
    <Wrap>
      <CommissionNotice>
        <strong>{t('vendor.wizard_addonCommissionTitle')}</strong>{' '}
        {t('vendor.wizard_addonCommissionBody')}
      </CommissionNotice>

      {isError ? (
        <ErrorState
          message={t('vendor.wizard_addonsLoadError')}
          onRetry={refetch}
        />
      ) : addons.length === 0 ? (
        !isLoading && (
          <EmptyAddons>{t('vendor.wizard_addonsEmpty')}</EmptyAddons>
        )
      ) : (
        <AddonList>
          {addons.map(addon => (
            <AddonRow key={addon.id}>
              <AddonInfo>
                <AddonName $inactive={!addon.is_active}>{addon.name}</AddonName>
                {addon.description && (
                  <AddonDesc>{addon.description}</AddonDesc>
                )}
              </AddonInfo>
              <AddonPrice>{formatPrice(Number(addon.price))}</AddonPrice>
              <AddonActions>
                <Switch
                  size="small"
                  checked={addon.is_active}
                  loading={
                    toggleMutation.isPending &&
                    toggleMutation.variables.addonId === addon.id
                  }
                  onChange={checked =>
                    toggleMutation.mutate({
                      addonId: addon.id,
                      isActive: checked,
                    })
                  }
                  aria-label={t('vendor.wizard_addonActive', {
                    name: addon.name,
                  })}
                />
                <Popconfirm
                  title={t('vendor.wizard_addonRemoveTitle', {
                    name: addon.name,
                  })}
                  okText={t('vendor.wizard_remove')}
                  cancelText={t('common.cancel')}
                  onConfirm={() => deleteMutation.mutate(addon.id)}
                >
                  <Button
                    type="text"
                    danger
                    icon={<Trash2 size={14} />}
                    aria-label={t('vendor.wizard_addonRemove', {
                      name: addon.name,
                    })}
                  />
                </Popconfirm>
              </AddonActions>
            </AddonRow>
          ))}
        </AddonList>
      )}

      <AddForm>
        <AddFormRow>
          <Input
            placeholder={t('vendor.wizard_addonName')}
            maxLength={SERVICE_LIMITS.itemName}
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <InputNumber
            placeholder={t('vendor.wizard_addonPrice')}
            value={price ? Number(price) : undefined}
            onChange={v => setPrice(v ? String(v) : '')}
            min={1}
            prefix="₹"
          />
          <Button
            type="primary"
            icon={<Plus size={14} />}
            disabled={!canSubmit}
            loading={createMutation.isPending}
            onClick={() => createMutation.mutate()}
          >
            {t('vendor.wizard_addonAdd')}
          </Button>
        </AddFormRow>
        <Input
          placeholder={t('vendor.wizard_addonDescription')}
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
      </AddForm>
    </Wrap>
  );
}
