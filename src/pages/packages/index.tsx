import { PackageBuilderCta } from '@/components/storefront/package-builder-cta';
import { PackagesShowcase } from '@/components/storefront/packages-showcase';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { Ideas } from './styled';

export default function PackagesPage() {
  return (
    <StoreLayout>
      <PackagesShowcase />
      <PackageBuilderCta />
      <Ideas>
        <SuggestedServices />
      </Ideas>
    </StoreLayout>
  );
}
