import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

/** "18:30" as people say it: "6:30 PM". Anything else typed in is shown as it is. */
export function formatEventTime(value?: string | null): string {
  if (!value) return '';
  const time = dayjs(value, ['HH:mm', 'HH:mm:ss'], true);
  return time.isValid() ? time.format('h:mm A') : value;
}
