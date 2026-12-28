import { guides, organisers } from '../../shared/guides.js';
import i18n from './index';

/** Buying advice, loaded only by the pages that show it. */
i18n.addResourceBundle(
  'en',
  'translation',
  { guides: { ...guides, organisers } },
  true,
  true,
);
