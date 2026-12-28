import { Button, Calendar, Modal } from 'antd';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEventDateModal } from './helper';
import { CalendarWrap, Day, Intro, Month, MonthBar } from './styled';

interface EventDateModalProps {
  open: boolean;
  onClose: () => void;
}

export default function EventDateModal({ open, onClose }: EventDateModalProps) {
  const { t } = useTranslation();
  const date = useEventDateModal(onClose);

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={t('storefront.eventDateTitle')}
      width={400}
      centered
      footer={
        date.hasDate ? (
          <Button onClick={date.clear}>{t('storefront.eventDateClear')}</Button>
        ) : null
      }
    >
      <Intro>{t('storefront.eventDateText')}</Intro>
      <CalendarWrap>
        <Calendar
          fullscreen={false}
          value={date.shown}
          disabledDate={date.isPast}
          onSelect={(day, { source }) => source === 'date' && date.choose(day)}
          fullCellRender={day => (
            <Day $chosen={date.isChosen(day)}>{day.date()}</Day>
          )}
          headerRender={() => (
            <MonthBar>
              <Button
                type="text"
                icon={<ChevronLeft size={18} />}
                disabled={!date.canGoBack}
                onClick={() => date.move(-1)}
                aria-label={t('storefront.eventDatePrevious')}
              />
              <Month aria-live="polite">{date.month}</Month>
              <Button
                type="text"
                icon={<ChevronRight size={18} />}
                onClick={() => date.move(1)}
                aria-label={t('storefront.eventDateNext')}
              />
            </MonthBar>
          )}
        />
      </CalendarWrap>
    </Modal>
  );
}
