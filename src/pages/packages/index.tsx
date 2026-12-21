import { CategoryTiles } from '@/components/storefront/category-tiles';
import { PackageBuilderCta } from '@/components/storefront/package-builder-cta';
import { PackagesShowcase } from '@/components/storefront/packages-showcase';
import { StoreLayout } from '@/components/storefront/store-layout';

export default function PackagesPage() {
  return (
    <StoreLayout>
      <PackageBuilderCta />
      <PackagesShowcase showEmptyState />
      <CategoryTiles />
    </StoreLayout>
  );
}
