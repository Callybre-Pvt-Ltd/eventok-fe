import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { StoreOutlet } from '@/components/storefront/store-outlet';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { RouteErrorBoundary } from '@/routes/RouteErrorBoundary';
import { RouteSeo } from '@/routes/RouteSeo';
import { ScrollToTop } from '@/routes/ScrollToTop';
import { LoadingState } from '@/components/global/loading-state';
import {
  loadBecomeVendorPage,
  loadCartPage,
  loadHomePage,
  loadOneClickBookingPage,
  loadPackageDetailPage,
  loadPackagesPage,
  loadProductPage,
  loadShopPage,
} from '@/routes/entry-pages';

const PortalLayout = lazy(async () => ({
  default: (await import('@/components/global/portal-layout')).PortalLayout,
}));

const HomePage = lazy(loadHomePage);
const ShopPage = lazy(loadShopPage);
const ProductPage = lazy(loadProductPage);
const PackagesPage = lazy(loadPackagesPage);
const OneClickBookingPage = lazy(loadOneClickBookingPage);
const PackageDetailPage = lazy(loadPackageDetailPage);
const CartPage = lazy(loadCartPage);
const AuthContinuePage = lazy(() => import('@/pages/auth-continue'));
const SsoCallbackPage = lazy(() => import('@/pages/sso-callback'));
const CheckoutPage = lazy(() => import('@/pages/checkout'));
const EventOrganisersPage = lazy(() => import('@/pages/event-organisers'));
const AboutPage = lazy(() => import('@/pages/about'));
const ContactPage = lazy(() => import('@/pages/contact'));
const NotFoundPage = lazy(() => import('@/pages/not-found'));
const LoginPage = lazy(() => import('@/pages/login'));
const RegisterPage = lazy(() => import('@/pages/register'));
const CompleteProfilePage = lazy(() => import('@/pages/complete-profile'));
const ForgotPasswordPage = lazy(() => import('@/pages/forgot-password'));

const CustomerDashboardPage = lazy(() => import('@/pages/customer/dashboard'));
const CustomerBookingsPage = lazy(() => import('@/pages/customer/bookings'));
const CustomerChatPage = lazy(() => import('@/pages/customer/chat'));
const CustomerPaymentsPage = lazy(() => import('@/pages/customer/payments'));
const CustomerNotificationsPage = lazy(
  () => import('@/pages/customer/notifications'),
);
const CustomerProfilePage = lazy(() => import('@/pages/customer/profile'));

const VendorDashboardPage = lazy(() => import('@/pages/vendor/dashboard'));
const VendorServicesPage = lazy(() => import('@/pages/vendor/services'));
const ServiceWizardPage = lazy(() => import('@/pages/vendor/services/wizard'));
const VendorPackagesPage = lazy(() => import('@/pages/vendor/packages'));
const VendorBookingsPage = lazy(() => import('@/pages/vendor/bookings'));
const VendorEarningsPage = lazy(() => import('@/pages/vendor/earnings'));
const VendorProfilePage = lazy(() => import('@/pages/vendor/profile'));
const BecomeVendorPage = lazy(loadBecomeVendorPage);

const AdminDashboardPage = lazy(() => import('@/pages/admin/dashboard'));
const AdminCustomersPage = lazy(() => import('@/pages/admin/customers'));
const AdminVendorsPage = lazy(() => import('@/pages/admin/vendors'));
const AdminCategoriesPage = lazy(() => import('@/pages/admin/categories'));
const AdminHeroSlidesPage = lazy(() => import('@/pages/admin/hero-slides'));
const AdminBookingsPage = lazy(() => import('@/pages/admin/bookings'));
const AdminPaymentsPage = lazy(() => import('@/pages/admin/payments'));
const FaqPage = lazy(() => import('@/pages/faq'));
const AdminRefundsPage = lazy(() => import('@/pages/admin/refunds'));
const AdminServicesPage = lazy(() => import('@/pages/admin/services'));
const AdminPayoutsPage = lazy(() => import('@/pages/admin/payouts'));
const AdminReviewsPage = lazy(() => import('@/pages/admin/reviews'));
const AdminAnalyticsPage = lazy(() => import('@/pages/admin/analytics'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteSeo />
      <RouteErrorBoundary>
        <Suspense fallback={<LoadingState />}>
          <Routes>
            {/* Public storefront */}
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.SHOP} element={<ShopPage />} />
            <Route path={ROUTES.SHOP_CATEGORY} element={<ShopPage />} />
            <Route path={ROUTES.PRODUCT} element={<ProductPage />} />
            <Route path={ROUTES.PACKAGES} element={<PackagesPage />} />
            <Route
              path={ROUTES.ONE_CLICK_BOOKING}
              element={<OneClickBookingPage key="smart" defaultMode="smart" />}
            />
            <Route
              path={ROUTES.PACKAGE_BUILDER}
              element={
                <OneClickBookingPage key="custom" defaultMode="custom" />
              }
            />
            <Route
              path={ROUTES.PACKAGE_DETAIL}
              element={<PackageDetailPage />}
            />
            <Route path={ROUTES.CART} element={<CartPage />} />
            <Route path={ROUTES.CHECKOUT} element={<CheckoutPage />} />
            <Route path={ROUTES.ABOUT} element={<AboutPage />} />
            <Route
              path={ROUTES.EVENT_ORGANISERS}
              element={<EventOrganisersPage />}
            />
            <Route path={ROUTES.CONTACT} element={<ContactPage />} />
            <Route path={ROUTES.BECOME_VENDOR} element={<BecomeVendorPage />} />

            {/* Legacy orange discovery → storefront */}
            <Route
              path={ROUTES.SERVICES}
              element={<Navigate to={ROUTES.SHOP} replace />}
            />
            <Route
              path={ROUTES.SERVICE_DETAIL}
              element={<Navigate to={ROUTES.SHOP} replace />}
            />
            <Route
              path={ROUTES.CATEGORIES}
              element={<Navigate to={ROUTES.SHOP} replace />}
            />
            <Route
              path={ROUTES.VENDORS}
              element={<Navigate to={ROUTES.SHOP} replace />}
            />
            <Route
              path={ROUTES.VENDOR_DETAIL}
              element={<Navigate to={ROUTES.SHOP} replace />}
            />
            <Route
              path={ROUTES.TESTIMONIALS}
              element={
                <Navigate
                  to={{ pathname: ROUTES.HOME, hash: '#previous-work' }}
                  replace
                />
              }
            />
            <Route path={ROUTES.FAQ} element={<FaqPage />} />

            {/* Auth */}
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
            <Route
              path={ROUTES.COMPLETE_PROFILE}
              element={
                <ProtectedRoute allowIncompleteProfile>
                  <CompleteProfilePage />
                </ProtectedRoute>
              }
            />
            {/* Old onboarding links: profiles are now created silently on sign-in. */}
            <Route
              path={ROUTES.ONBOARDING}
              element={<Navigate to={ROUTES.AUTH_CONTINUE} replace />}
            />
            <Route path={ROUTES.AUTH_CONTINUE} element={<AuthContinuePage />} />
            <Route
              path={ROUTES.FORGOT_PASSWORD}
              element={<ForgotPasswordPage />}
            />
            <Route path={ROUTES.SSO_CALLBACK} element={<SsoCallbackPage />} />
            <Route
              path={ROUTES.VENDOR_LOGIN}
              element={<Navigate to={ROUTES.LOGIN} replace />}
            />

            {/* Signed-in shopper pages — part of the website, not a portal. Open to every
            signed-in role, because anyone may buy on the marketplace and therefore needs
            somewhere to see their own bookings, payments and chats. */}
            <Route
              path={ROUTES.CUSTOMER}
              element={
                <ProtectedRoute>
                  <StoreOutlet />
                </ProtectedRoute>
              }
            >
              <Route index element={<CustomerDashboardPage />} />
              <Route path="dashboard" element={<CustomerDashboardPage />} />
              <Route path="bookings" element={<CustomerBookingsPage />} />
              <Route path="chat" element={<CustomerChatPage />} />
              <Route path="payments" element={<CustomerPaymentsPage />} />
              <Route
                path="notifications"
                element={<CustomerNotificationsPage />}
              />
              <Route path="profile" element={<CustomerProfilePage />} />
            </Route>

            {/* Vendor portal */}
            <Route
              path={ROUTES.VENDOR_PENDING}
              element={<Navigate to={ROUTES.BECOME_VENDOR} replace />}
            />
            <Route
              path={ROUTES.VENDOR}
              element={
                <ProtectedRoute roles={['vendor']}>
                  <PortalLayout role="vendor" />
                </ProtectedRoute>
              }
            >
              <Route
                index
                element={<Navigate to={ROUTES.VENDOR_DASHBOARD} replace />}
              />
              <Route path="dashboard" element={<VendorDashboardPage />} />
              <Route path="services" element={<VendorServicesPage />} />
              <Route path="services/new" element={<ServiceWizardPage />} />
              <Route
                path="services/:serviceId/edit"
                element={<ServiceWizardPage />}
              />
              <Route path="packages" element={<VendorPackagesPage />} />
              <Route path="bookings" element={<VendorBookingsPage />} />
              <Route path="earnings" element={<VendorEarningsPage />} />
              <Route path="profile" element={<VendorProfilePage />} />
            </Route>

            {/* Admin portal */}
            <Route
              path={ROUTES.ADMIN}
              element={
                <ProtectedRoute roles={['admin', 'super_admin']}>
                  <PortalLayout role="admin" />
                </ProtectedRoute>
              }
            >
              <Route
                index
                element={<Navigate to={ROUTES.ADMIN_DASHBOARD} replace />}
              />
              <Route path="dashboard" element={<AdminDashboardPage />} />
              <Route
                path="super-admins"
                element={<Navigate to={ROUTES.ADMIN_CUSTOMERS} replace />}
              />
              <Route
                path="approvals"
                element={
                  <Navigate
                    to={`${ROUTES.ADMIN_VENDORS}?status=pending`}
                    replace
                  />
                }
              />
              <Route path="customers" element={<AdminCustomersPage />} />
              <Route path="vendors" element={<AdminVendorsPage />} />
              <Route path="categories" element={<AdminCategoriesPage />} />
              <Route path="hero-slides" element={<AdminHeroSlidesPage />} />
              <Route path="bookings" element={<AdminBookingsPage />} />
              <Route path="payments" element={<AdminPaymentsPage />} />
              <Route path="refunds" element={<AdminRefundsPage />} />
              <Route path="services" element={<AdminServicesPage />} />
              <Route path="payouts" element={<AdminPayoutsPage />} />
              <Route path="reviews" element={<AdminReviewsPage />} />
              <Route path="analytics" element={<AdminAnalyticsPage />} />
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </BrowserRouter>
  );
}
