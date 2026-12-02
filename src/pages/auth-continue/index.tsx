import { useTranslation } from 'react-i18next';
import { Navigate } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';
import { useAuthContinuePage } from './helper';
import { PageWrap } from './styled';

export default function AuthContinuePage() {
  const { t } = useTranslation();
  const { redirectTo, toLogin, failed, sessionError, retry, signOut } =
    useAuthContinuePage();

  if (redirectTo) return <Navigate to={redirectTo} replace />;
  if (toLogin) return <Navigate to={ROUTES.LOGIN} replace />;

  return (
    <PageWrap>
      {failed ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <ErrorState
            message={sessionError ?? t('auth.portalUnavailable')}
            onRetry={retry}
          />
          <Button variant="outline" onClick={signOut}>
            {t('auth.signOut')}
          </Button>
        </div>
      ) : (
        <LoadingState text={t('auth.signingIn')} />
      )}
    </PageWrap>
  );
}
