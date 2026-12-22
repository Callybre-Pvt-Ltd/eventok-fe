import { ROUTES } from '@/constants/routes';

export interface FooterColumn {
  titleKey: string;
  links: { label: string; to: string }[];
}

export interface CityColumn {
  city: string;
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
        { label: 'Help Center', to: ROUTES.CONTACT },
        { label: 'FAQs', to: ROUTES.FAQ },
        { label: 'How to Book', to: ROUTES.ABOUT },
        { label: 'My Orders', to: ROUTES.CUSTOMER_BOOKINGS },
      ],
    },
    {
      titleKey: 'storefront.footerLegal',
      links: [
        { label: 'Terms of Use', to: ROUTES.ABOUT },
        { label: 'Privacy Policy', to: ROUTES.ABOUT },
        { label: 'Disclaimer', to: ROUTES.ABOUT },
        { label: 'Cancellation & Refund', to: ROUTES.FAQ },
      ],
    },
  ];

  const cityDirectory: CityColumn[] = [
    {
      city: 'Indore',
      links: [
        {
          label: 'Wedding Booking in Indore',
          to: `${ROUTES.SHOP}?event=wedding`,
        },
        {
          label: 'Wedding Decoration in Indore',
          to: `${ROUTES.SHOP}?event=wedding`,
        },
        { label: 'Haldi Decoration in Indore', to: '/category/haldi-mehendi' },
        {
          label: 'Birthday Decoration in Indore',
          to: `${ROUTES.SHOP}?event=birthday`,
        },
        {
          label: 'Anniversary Setup in Indore',
          to: `${ROUTES.SHOP}?event=anniversary`,
        },
      ],
    },
    {
      city: 'Bhopal',
      links: [
        {
          label: 'Wedding Decoration in Bhopal',
          to: `${ROUTES.SHOP}?event=wedding`,
        },
        { label: 'Wedding Packages Bhopal', to: ROUTES.PACKAGES },
        {
          label: 'Birthday Decoration in Bhopal',
          to: `${ROUTES.SHOP}?event=birthday`,
        },
        { label: 'Haldi Setup in Bhopal', to: '/category/haldi-mehendi' },
      ],
    },
    {
      city: 'Ahmedabad',
      links: [
        {
          label: 'Wedding Decoration in Ahmedabad',
          to: `${ROUTES.SHOP}?event=wedding`,
        },
        {
          label: 'Birthday Decoration in Ahmedabad',
          to: `${ROUTES.SHOP}?event=birthday`,
        },
        {
          label: 'Baby Shower in Ahmedabad',
          to: `${ROUTES.SHOP}?event=baby-shower`,
        },
        {
          label: 'Corporate Event Setup',
          to: `${ROUTES.SHOP}?event=corporate`,
        },
      ],
    },
  ];

  return { columns, cityDirectory, year: new Date().getFullYear() };
}
