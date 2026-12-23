const DAY_MS = 86_400_000;

/** Today on this device, as YYYY-MM-DD. */
const today = (): string => new Date().toLocaleDateString('en-CA');

/** The date itself, or nothing when it is not a date or has passed. */
export const upcomingDate = (date: unknown): string =>
  typeof date === 'string' &&
  /^\d{4}-\d{2}-\d{2}$/.test(date) &&
  date >= today()
    ? date
    : '';

export const daysUntil = (date: string): number =>
  Math.round((Date.parse(date) - Date.parse(today())) / DAY_MS);

/** "12 Jan" */
export const shortDate = (date: string): string =>
  new Date(`${date}T00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
