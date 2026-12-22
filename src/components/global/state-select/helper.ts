import { STATE_NAMES } from '@/constants/india-states';

export interface StateSelectProps {
  id?: string;
  value?: string;
  onChange?: (state?: string) => void;
  size?: 'large';
  status?: 'error';
}

export const STATE_OPTIONS = STATE_NAMES.map(name => ({
  value: name,
  label: name,
}));

/** Older addresses may hold "MADHYA PRADESH", which is the same choice in the list. */
export const matchState = (saved?: string): string | undefined => {
  const typed = saved?.trim().toLowerCase();
  if (!typed) return undefined;
  return STATE_NAMES.find(name => name.toLowerCase() === typed) ?? saved;
};
