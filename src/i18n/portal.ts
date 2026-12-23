import i18n from './index';
import { admin } from './locales/en/admin';
import { vendor } from './locales/en/vendor';

/** Portal texts, loaded with the portals: shoppers never need them. */
i18n.addResourceBundle('en', 'translation', { admin, vendor }, true, true);
