/** Pages a visitor may land on straight from a search or a shared link. */
export const loadHomePage = () => import('@/pages/home');
export const loadShopPage = () => import('@/pages/shop');
export const loadProductPage = () => import('@/pages/product');
export const loadPackagesPage = () => import('@/pages/packages');
export const loadPackageDetailPage = () => import('@/pages/package-detail');
export const loadOneClickBookingPage = () =>
  import('@/pages/one-click-booking');
export const loadCartPage = () => import('@/pages/cart');
export const loadBecomeVendorPage = () => import('@/pages/become-vendor');

const ENTRY_PAGES: [RegExp, () => Promise<unknown>][] = [
  [/^\/$/, loadHomePage],
  [/^\/(shop$|category\/)/, loadShopPage],
  [/^\/product\//, loadProductPage],
  [/^\/packages\/?$/, loadPackagesPage],
  [/^\/(one-click-booking|packages\/custom)$/, loadOneClickBookingPage],
  [/^\/packages\//, loadPackageDetailPage],
  [/^\/become-a-vendor\/?$/, loadBecomeVendorPage],
];

/** Fetches the code of the page being opened, before React asks for it. */
export async function preloadEntryPage(pathname: string): Promise<void> {
  const load = ENTRY_PAGES.find(([path]) => path.test(pathname))?.[1];
  // A failed download is handled where the page is rendered.
  await load?.().catch(() => undefined);
}

/** Warms the vendor onboarding chunk before navigation starts. */
export function preloadBecomeVendorPage(): void {
  void loadBecomeVendorPage().catch(() => undefined);
}

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

/** Once the first page has settled, fetches the pages people usually open next. */
export function preloadNextPages(): void {
  const { connection } = navigator as Navigator & {
    connection?: NetworkInformation;
  };
  // On a slow or metered line these would hold up what the visitor is looking at.
  if (connection?.saveData) return;
  if (connection?.effectiveType && connection.effectiveType !== '4g') return;
  const load = () => {
    for (const page of [
      loadShopPage,
      loadProductPage,
      loadCartPage,
      loadBecomeVendorPage,
    ]) {
      page().catch(() => undefined);
    }
  };
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(load, { timeout: 5000 });
  } else {
    setTimeout(load, 3000);
  }
}
