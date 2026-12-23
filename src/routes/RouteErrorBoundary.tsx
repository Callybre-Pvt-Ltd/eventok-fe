import { Component, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { ErrorState } from '@/components/global/error-state';

interface CatchErrorsProps {
  /** A new value clears a caught error, so leaving the broken page recovers the app. */
  resetKey: string;
  fallback: ReactNode;
  children: ReactNode;
}

class CatchErrors extends Component<CatchErrorsProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidUpdate(previous: CatchErrorsProps) {
    if (this.state.failed && previous.resetKey !== this.props.resetKey) {
      this.setState({ failed: false });
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Shows a message with a reload button when a page crashes, instead of a blank screen. */
export function RouteErrorBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  return (
    <CatchErrors
      resetKey={pathname}
      fallback={
        <ErrorState
          message={t('common.pageCrashed')}
          onRetry={() => window.location.reload()}
        />
      }
    >
      {children}
    </CatchErrors>
  );
}
