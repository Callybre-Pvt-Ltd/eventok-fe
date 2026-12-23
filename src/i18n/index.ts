import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { common } from './locales/en/common';
import { auth } from './locales/en/auth';
import { customer } from './locales/en/customer';
import { nav } from './locales/en/nav';
import { marketplace } from './locales/en/marketplace';
import { categoriesPage } from './locales/en/categories';
import { storefront } from './locales/en/storefront';
import { notifications } from './locales/en/notifications';
import { onboarding } from './locales/en/onboarding';
import { planner } from './locales/en/planner';
import { seo } from './locales/en/seo';

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        common,
        auth,
        customer,
        nav,
        marketplace,
        categoriesPage,
        storefront,
        onboarding,
        planner,
        seo,
        notifications,
      },
    },
  },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export default i18n;
