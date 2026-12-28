import { Button } from 'antd';
import { Plus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { PackageCard } from '@/components/vendor/package-card';
import { PackageFormModal } from '@/components/vendor/package-form-modal';
import { ROUTES } from '@/constants/routes';
import { ListingTips } from '@/components/vendor/listing-tips';
import { useVendorPackages } from './helper';
import { PackageGrid, PageTitle, Toolbar } from './styled';

export default function VendorPackagesPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const page = useVendorPackages();

  if (page.isLoading) return <LoadingState />;
  if (page.isError) {
    return (
      <ErrorState
        message={t('vendor.packagesLoadError')}
        onRetry={page.refetch}
      />
    );
  }

  return (
    <>
      <Toolbar>
        <PageTitle $palette={palette}>{t('vendor.packagesTitle')}</PageTitle>
        {page.hasPublishedServices && (
          <Button
            type="primary"
            size="large"
            icon={<Plus size={16} strokeWidth={2.5} />}
            onClick={() => page.openForm(null)}
          >
            {t('vendor.addPackage')}
          </Button>
        )}
      </Toolbar>

      {page.packages.length > 0 ? (
        <PackageGrid>
          {page.packages.map(pkg => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              activeLabel={page.activeLabel}
              toggling={page.togglingId === pkg.id}
              onToggle={page.toggle.mutate}
              onEdit={page.openForm}
            />
          ))}
        </PackageGrid>
      ) : page.hasPublishedServices ? (
        <EmptyState
          title={t('vendor.noPackagesTitle')}
          description={t('vendor.noPackages')}
        />
      ) : (
        <EmptyState
          title={t('vendor.publishServiceFirstTitle')}
          description={t('vendor.publishServiceFirst')}
          action={
            <Link to={ROUTES.VENDOR_SERVICES}>
              <Button type="primary" size="large">
                {t('vendor.goToServices')}
              </Button>
            </Link>
          }
        />
      )}

      <PackageFormModal
        key={page.formKey}
        open={page.formOpen}
        pkg={page.editing}
        services={page.services}
        saving={page.save.isPending}
        onClose={page.closeForm}
        onSubmit={page.save.mutate}
      />
      <ListingTips />
    </>
  );
}
