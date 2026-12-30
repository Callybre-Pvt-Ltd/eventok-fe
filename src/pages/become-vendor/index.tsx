import '@/i18n/portal';
import { Button } from 'antd';
import { Link } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { RelatedCategories } from '@/components/storefront/related-categories';
import { StoreLayout } from '@/components/storefront/store-layout';
import { ApplicationForm } from '@/components/vendor/application-form';
import { ApplicationStatus } from '@/components/vendor/application-status';
import { PartnerBenefits } from '@/components/vendor/partner-benefits';
import { photography } from '@/design-system/tokens/photography';
import { photoProps } from '@/utils/images';
import { useBecomeVendorPage } from './helper';
import {
  Column,
  GuestActions,
  GuestCard,
  Intro,
  Layout,
  Page,
  Photo,
  Requirement,
  RequirementText,
  RequirementTitle,
  Requirements,
  Title,
} from './styled';

const REQUIREMENTS = ['Business', 'Identity', 'Documents'];

export default function BecomeVendorPage() {
  const page = useBecomeVendorPage();
  const { t, vendor } = page;

  return (
    <StoreLayout explore="none">
      <Page>
        <Title>
          {vendor ? t('onboarding.statusTitle') : t('onboarding.title')}
        </Title>
        <Intro>
          {vendor
            ? t('onboarding.statusIntro', { name: vendor.businessName })
            : t('onboarding.intro')}
        </Intro>

        <Layout>
          <Column>
            {page.isLoading ? (
              <LoadingState />
            ) : page.error ? (
              <ErrorState message={page.errorMessage} onRetry={page.retry} />
            ) : page.isGuest ? (
              <>
                <GuestCard>
                  <Requirements>
                    {REQUIREMENTS.map(key => (
                      <Requirement key={key}>
                        <RequirementTitle>
                          {t(`onboarding.need${key}`)}
                        </RequirementTitle>
                        <RequirementText>
                          {t(`onboarding.need${key}Text`)}
                        </RequirementText>
                      </Requirement>
                    ))}
                  </Requirements>
                  <GuestActions>
                    <Link to={page.registerPath}>
                      <Button type="primary" size="large">
                        {t('onboarding.createAccount')}
                      </Button>
                    </Link>
                    <Link to={page.loginPath}>
                      <Button size="large">
                        {t('onboarding.haveAccount')}
                      </Button>
                    </Link>
                  </GuestActions>
                </GuestCard>
                <Photo
                  {...photoProps(photography.weddings[0], 'half')}
                  alt=""
                />
              </>
            ) : (
              <>
                {vendor && !page.editing && (
                  <ApplicationStatus vendor={vendor} />
                )}
                {vendor?.status === 'rejected' && !page.editing && (
                  <GuestActions>
                    <Button
                      type="primary"
                      size="large"
                      onClick={page.startEditing}
                    >
                      {t('onboarding.fixAndResubmit')}
                    </Button>
                  </GuestActions>
                )}
                {(!vendor || page.editing) && (
                  <ApplicationForm
                    vendor={vendor}
                    onSubmitted={page.onSubmitted}
                  />
                )}
              </>
            )}
          </Column>
          <PartnerBenefits />
        </Layout>
        <RelatedCategories title={t('onboarding.categoriesTitle')} />
      </Page>
    </StoreLayout>
  );
}
