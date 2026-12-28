import { Button, Popconfirm } from 'antd';
import { Eye, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { Booking } from '@/types';
import { describeActions, type VendorBookingActionHandlers } from './helper';
import { ActionRow } from './styled';

interface VendorBookingActionsProps {
  booking: Booking;
  handlers: VendorBookingActionHandlers;
  onViewDetails?: (booking: Booking) => void;
}

export function VendorBookingActions({
  booking,
  handlers,
  onViewDetails,
}: VendorBookingActionsProps) {
  const { t } = useTranslation();
  const view = describeActions(booking, handlers);
  const customer = booking.customerName || t('vendor.theCustomer');

  return (
    <ActionRow onClick={event => event.stopPropagation()}>
      {onViewDetails && (
        <Button icon={<Eye size={14} />} onClick={() => onViewDetails(booking)}>
          {t('vendor.viewDetails')}
        </Button>
      )}
      {view.canDecide && (
        <>
          <Popconfirm
            title={t('vendor.approveConfirmTitle')}
            description={t('vendor.approveConfirmCopy', { customer })}
            okText={t('vendor.confirmApprove')}
            cancelText={t('common.cancel')}
            onConfirm={() => handlers.accept(booking)}
          >
            <Button
              type="primary"
              loading={view.busyKind === 'accept'}
              disabled={view.disabled && view.busyKind !== 'accept'}
            >
              {t('vendor.approve')}
            </Button>
          </Popconfirm>
          <Button
            danger
            loading={view.busyKind === 'reject'}
            disabled={view.disabled && view.busyKind !== 'reject'}
            onClick={() => handlers.reject(booking)}
          >
            {t('vendor.reject')}
          </Button>
        </>
      )}
      {view.canStart && (
        <Popconfirm
          title={t('vendor.startConfirmTitle')}
          description={t('vendor.startConfirmCopy')}
          okText={t('vendor.confirmStart')}
          cancelText={t('common.cancel')}
          onConfirm={() => handlers.start(booking)}
        >
          <Button
            type="primary"
            icon={<Play size={14} />}
            loading={view.busyKind === 'start'}
            disabled={view.disabled && view.busyKind !== 'start'}
          >
            {t('vendor.start')}
          </Button>
        </Popconfirm>
      )}
      {view.canCancel && (
        <Button
          danger
          loading={view.busyKind === 'cancel'}
          disabled={view.disabled && view.busyKind !== 'cancel'}
          onClick={() => handlers.cancel(booking)}
        >
          {t('vendor.cancelBooking')}
        </Button>
      )}
    </ActionRow>
  );
}
