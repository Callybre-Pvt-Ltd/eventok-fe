import dayjs from 'dayjs';
import { Button, DatePicker, Input, Rate } from 'antd';
import { CalendarClock, CreditCard, Search, Star, XCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Field, FieldLabel, FormModal } from '@/components/ui/form-modal';
import { ROUTES } from '@/constants/routes';
import type { Booking } from '@/types';
import { amountDue } from '@/utils/customer-bookings';
import { formatPrice } from '@/utils/storefront/pricing';
import {
  isDateUnavailable,
  REVIEW_COMMENT_LIMIT,
  useBookingActions,
} from './helper';
import { ActionsRow, DialogCopy, DialogNotice } from './styled';

interface BookingActionsProps {
  booking: Booking;
}

export function BookingActions({ booking }: BookingActionsProps) {
  const { t } = useTranslation();
  const actions = useBookingActions(booking);
  const title = booking.serviceName || booking.eventType;

  if (
    !actions.showPay &&
    !actions.showChange &&
    !actions.showReview &&
    !actions.showFindAnother
  ) {
    return null;
  }

  return (
    <>
      <ActionsRow>
        {actions.showPay && (
          <Button
            type="primary"
            icon={<CreditCard size={15} />}
            loading={actions.isPaying}
            onClick={actions.pay}
          >
            {t('customer.payAmount', {
              amount: formatPrice(amountDue(booking)),
            })}
          </Button>
        )}
        {actions.showReview && (
          <Button
            type="primary"
            icon={<Star size={15} />}
            onClick={() => actions.openDialog('review')}
          >
            {t('customer.writeReview')}
          </Button>
        )}
        {actions.showFindAnother && (
          <Link to={ROUTES.SHOP}>
            <Button type="primary" icon={<Search size={15} />}>
              {t('customer.findAnotherVendor')}
            </Button>
          </Link>
        )}
        {actions.showChange && (
          <>
            <Button
              icon={<CalendarClock size={15} />}
              onClick={() => actions.openDialog('reschedule')}
            >
              {t('customer.changeDate')}
            </Button>
            <Button danger onClick={() => actions.openDialog('cancel')}>
              {t('customer.cancelBooking')}
            </Button>
          </>
        )}
      </ActionsRow>

      <FormModal
        open={actions.dialog === 'cancel'}
        onClose={actions.closeDialog}
        icon={XCircle}
        title={t('customer.cancelTitle')}
        subtitle={title}
        primaryLabel={t('customer.cancelConfirm')}
        primaryDanger
        primaryLoading={actions.isCancelling}
        onPrimary={actions.cancel}
        secondaryLabel={t('customer.keepBooking')}
      >
        <DialogCopy>{t('customer.cancelBody')}</DialogCopy>
        <DialogNotice>
          {actions.advancePaid
            ? t('customer.cancelRefundPaid', {
                amount: formatPrice(amountDue(booking)),
              })
            : t('customer.cancelRefundUnpaid')}
        </DialogNotice>
      </FormModal>

      <FormModal
        open={actions.dialog === 'reschedule'}
        onClose={actions.closeDialog}
        icon={CalendarClock}
        title={t('customer.changeDate')}
        subtitle={title}
        primaryLabel={t('customer.rescheduleConfirm')}
        primaryDisabled={!actions.canReschedule}
        primaryLoading={actions.isRescheduling}
        onPrimary={actions.reschedule}
        secondaryLabel={t('common.cancel')}
      >
        <DialogCopy>
          {t('customer.rescheduleBody', {
            date: dayjs(booking.eventDate).format('DD MMM YYYY'),
          })}
        </DialogCopy>
        <Field>
          <FieldLabel>{t('customer.newEventDate')}</FieldLabel>
          <DatePicker
            size="large"
            value={actions.newDate}
            onChange={actions.setNewDate}
            disabledDate={isDateUnavailable}
            format="DD MMM YYYY"
          />
        </Field>
      </FormModal>

      <FormModal
        open={actions.dialog === 'review'}
        onClose={actions.closeDialog}
        icon={Star}
        title={t('customer.writeReview')}
        subtitle={title}
        primaryLabel={t('customer.reviewSubmit')}
        primaryDisabled={actions.rating < 1}
        primaryLoading={actions.isReviewing}
        onPrimary={actions.submitReview}
        secondaryLabel={t('common.cancel')}
      >
        <div>
          <FieldLabel>{t('customer.reviewRating')}</FieldLabel>
          <div>
            <Rate value={actions.rating} onChange={actions.setRating} />
          </div>
        </div>
        <Field>
          <FieldLabel>{t('customer.reviewComment')}</FieldLabel>
          <Input.TextArea
            value={actions.comment}
            onChange={event => actions.setComment(event.target.value)}
            placeholder={t('customer.reviewCommentPlaceholder')}
            maxLength={REVIEW_COMMENT_LIMIT}
            rows={4}
          />
        </Field>
      </FormModal>
    </>
  );
}
