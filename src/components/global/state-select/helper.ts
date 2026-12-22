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
