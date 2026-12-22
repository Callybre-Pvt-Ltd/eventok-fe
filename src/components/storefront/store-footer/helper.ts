import { ROUTES } from '@/constants/routes';

export interface FooterColumn {
  titleKey: string;
  links: { label: string; to: string }[];
}

export function useStoreFooter() {
  const columns: FooterColumn[] = [
    {
      titleKey: 'storefront.footerServices',
      links: [
        { label: 'Wedding Decoration', to: `${ROUTES.SHOP}?event=wedding` },
        { label: 'Birthday Decoration', to: `${ROUTES.SHOP}?event=birthday` },
        {
          label: 'Anniversary Decoration',
          to: `${ROUTES.SHOP}?event=anniversary`,
        },
        { label: 'Baby Shower', to: `${ROUTES.SHOP}?event=baby-shower` },
      ],
    },
    {
      titleKey: 'storefront.footerCategories',
      links: [
        { label: 'Wedding Packages', to: ROUTES.PACKAGES },
        { label: 'Haldi & Mehendi', to: '/category/haldi-mehendi' },
        { label: 'Floral Decor', to: '/category/floral-decor' },
        { label: 'Photographer', to: '/category/photography-videography' },
      ],
    },
    {
      titleKey: 'storefront.footerCompany',
      links: [
        { label: 'About Us', to: ROUTES.ABOUT },
        { label: 'Contact Us', to: ROUTES.CONTACT },
        { label: 'Become a Vendor', to: ROUTES.BECOME_VENDOR },
      ],
    },
    {
      titleKey: 'storefront.footerSupport',
      links: [
        { label: 'Contact Support', to: ROUTES.CONTACT },
        { label: 'FAQs', to: ROUTES.FAQ },
        { label: 'How to Book', to: ROUTES.ABOUT },
        { label: 'My Bookings', to: ROUTES.CUSTOMER_BOOKINGS },
      ],
    },
  ];

  return { columns, year: new Date().getFullYear() };
}
