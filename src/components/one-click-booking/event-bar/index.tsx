import { Button } from 'antd';
import { CalendarDays, MapPin, PartyPopper, Users } from 'lucide-react';
import type { OneClickEventDetails } from '@/types/one-click-booking';
import { useEventBar } from './helper';
import { Bar, Fact, Facts } from './styled';

const ICONS = {
  type: PartyPopper,
  place: MapPin,
  date: CalendarDays,
  guests: Users,
} as const;

interface EventBarProps {
  details: OneClickEventDetails;
  onEdit: () => void;
}

/** Keeps the answers from step 1 in view while the customer chooses. */
export function EventBar({ details, onEdit }: EventBarProps) {
  const { t, facts } = useEventBar(details);

  return (
    <Bar>
      <Facts>
        {facts.map(({ key, text }) => {
          const Icon = ICONS[key];
          return (
            <Fact key={key}>
              <Icon size={16} aria-hidden="true" />
              {text}
            </Fact>
          );
        })}
      </Facts>
      <Button onClick={onEdit}>{t('planner.changeEvent')}</Button>
    </Bar>
  );
}
