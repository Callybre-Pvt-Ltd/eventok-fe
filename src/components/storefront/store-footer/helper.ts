import { ROUTES } from '@/constants/routes';

export interface FooterColumn {
  titleKey: string;
  links: { labelKey: string; to: string }[];
}

export function useStoreFooter() {
  const columns: FooterColumn[] = [
    {
      titleKey: 'storefront.footerServices',
      links: [
        {
          labelKey: 'storefront.footerLinks.wedding',
          to: `${ROUTES.SHOP}?event=wedding`,
        },
        {
          labelKey: 'storefront.footerLinks.birthday',
          to: `${ROUTES.SHOP}?event=birthday`,
        },
        {
          labelKey: 'storefront.footerLinks.anniversary',
          to: `${ROUTES.SHOP}?event=anniversary`,
        },
        {
          labelKey: 'storefront.footerLinks.babyShower',
          to: `${ROUTES.SHOP}?event=baby-shower`,
        },
      ],
    },
    {
      titleKey: 'storefront.footerCategories',
      links: [
        { labelKey: 'storefront.footerLinks.packages', to: ROUTES.PACKAGES },
        {
          labelKey: 'storefront.footerLinks.haldi',
          to: '/category/haldi-mehendi',
        },
        {
          labelKey: 'storefront.footerLinks.floral',
          to: '/category/floral-decor',
        },
        {
          labelKey: 'storefront.footerLinks.photo',
          to: '/category/photography-videography',
        },
      ],
    },
    {
      titleKey: 'storefront.footerCompany',
      links: [
        { labelKey: 'storefront.footerLinks.about', to: ROUTES.ABOUT },
        {
          labelKey: 'storefront.footerLinks.organisers',
          to: ROUTES.EVENT_ORGANISERS,
        },
        { labelKey: 'storefront.footerLinks.contact', to: ROUTES.CONTACT },
        { labelKey: 'storefront.footerLinks.vendor', to: ROUTES.BECOME_VENDOR },
      ],
    },
    {
      titleKey: 'storefront.footerSupport',
      links: [
        { labelKey: 'storefront.footerLinks.faq', to: ROUTES.FAQ },
        {
          labelKey: 'storefront.footerLinks.bookings',
          to: ROUTES.CUSTOMER_BOOKINGS,
        },
      ],
    },
  ];

  return { columns, year: new Date().getFullYear() };
}
