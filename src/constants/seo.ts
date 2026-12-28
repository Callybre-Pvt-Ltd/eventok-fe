import { ROUTES } from '@/constants/routes';

export const SEO_DEFAULT_IMAGE = '/og-image.webp';

interface RouteSeo {
  path: string;
  titleKey: string;
  descriptionKey?: string;
}

/** Pages search engines may list; a page's own data can replace these texts. */
export const PUBLIC_ROUTE_SEO: RouteSeo[] = [
  {
    path: ROUTES.HOME,
    titleKey: 'seo.homeTitle',
    descriptionKey: 'seo.homeDescription',
  },
  {
    path: ROUTES.EVENT_ORGANISERS,
    titleKey: 'seo.organisersTitle',
    descriptionKey: 'seo.organisersDescription',
  },
  {
    path: ROUTES.SHOP,
    titleKey: 'seo.shopTitle',
    descriptionKey: 'seo.shopDescription',
  },
  {
    path: ROUTES.SHOP_CATEGORY,
    titleKey: 'seo.shopTitle',
    descriptionKey: 'seo.shopDescription',
  },
  {
    path: ROUTES.PRODUCT,
    titleKey: 'seo.shopTitle',
    descriptionKey: 'seo.shopDescription',
  },
  {
    path: ROUTES.ONE_CLICK_BOOKING,
    titleKey: 'seo.oneClickTitle',
    descriptionKey: 'seo.oneClickDescription',
  },
  {
    path: ROUTES.PACKAGE_BUILDER,
    titleKey: 'seo.oneClickTitle',
    descriptionKey: 'seo.oneClickDescription',
  },
  {
    path: ROUTES.PACKAGES,
    titleKey: 'seo.packagesTitle',
    descriptionKey: 'seo.packagesDescription',
  },
  {
    path: ROUTES.PACKAGE_DETAIL,
    titleKey: 'seo.packagesTitle',
    descriptionKey: 'seo.packagesDescription',
  },
  {
    path: ROUTES.BECOME_VENDOR,
    titleKey: 'seo.becomeVendorTitle',
    descriptionKey: 'seo.becomeVendorDescription',
  },
  {
    path: ROUTES.ABOUT,
    titleKey: 'seo.aboutTitle',
    descriptionKey: 'seo.aboutDescription',
  },
  {
    path: ROUTES.FAQ,
    titleKey: 'seo.faqTitle',
    descriptionKey: 'seo.faqDescription',
  },
  {
    path: ROUTES.CONTACT,
    titleKey: 'seo.contactTitle',
    descriptionKey: 'seo.contactDescription',
  },
];

/** Personal pages: titled for the browser tab, kept out of search results. */
export const PRIVATE_ROUTE_SEO: RouteSeo[] = [
  { path: ROUTES.LOGIN, titleKey: 'seo.loginTitle' },
  { path: ROUTES.FORGOT_PASSWORD, titleKey: 'seo.loginTitle' },
  { path: ROUTES.AUTH_CONTINUE, titleKey: 'seo.loginTitle' },
  { path: ROUTES.SSO_CALLBACK, titleKey: 'seo.loginTitle' },
  { path: ROUTES.REGISTER, titleKey: 'seo.registerTitle' },
  { path: ROUTES.COMPLETE_PROFILE, titleKey: 'seo.accountTitle' },
  { path: ROUTES.CART, titleKey: 'seo.cartTitle' },
  { path: ROUTES.CHECKOUT, titleKey: 'seo.checkoutTitle' },
  { path: `${ROUTES.CUSTOMER}/*`, titleKey: 'seo.accountTitle' },
  { path: `${ROUTES.VENDOR}/*`, titleKey: 'seo.vendorTitle' },
  { path: `${ROUTES.ADMIN}/*`, titleKey: 'seo.adminTitle' },
];
