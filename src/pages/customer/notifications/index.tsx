import { Button } from 'antd';
import { useTranslation } from 'react-i18next';
import { AppPagination } from '@/components/global/app-pagination';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { relativeTime } from '@/utils/relative-time';
import { NOTIFICATIONS_PAGE_SIZE, useCustomerNotifications } from './helper';
import {
  HeaderRow,
  ItemMeta,
  ItemTitle,
  List,
  NotificationBody,
  NotificationItem,
  NotificationTime,
  PageTitle,
} from './styled';

export default function CustomerNotificationsPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const feed = useCustomerNotifications();

  if (feed.isLoading) return <LoadingState />;
  if (feed.isError) {
    return (
      <ErrorState
        message={t('customer.notificationsLoadError')}
        onRetry={feed.refetch}
      />
    );
  }

  return (
    <>
      <HeaderRow>
        <PageTitle $palette={palette}>{t('customer.notifications')}</PageTitle>
        {feed.hasUnread && (
          <Button loading={feed.isMarkingAll} onClick={feed.markAllRead}>
            {t('notifications.markAllRead')}
          </Button>
        )}
      </HeaderRow>

      {feed.total === 0 ? (
        <EmptyState description={t('customer.noNotifications')} />
      ) : (
        <>
          <List>
            {feed.items.map(notification => {
              const hasTarget = Boolean(feed.targetOf(notification));
              return (
                <NotificationItem
                  key={notification.id}
                  $palette={palette}
                  $unread={!notification.read}
                >
                  <NotificationBody>
                    <ItemTitle $palette={palette}>
                      {notification.title}
                    </ItemTitle>
                    <ItemMeta $palette={palette}>{notification.body}</ItemMeta>
                    <NotificationTime>
                      {relativeTime(notification.createdAt)}
                    </NotificationTime>
                  </NotificationBody>
                  {(hasTarget || !notification.read) && (
                    <Button
                      type={hasTarget ? 'default' : 'text'}
                      onClick={() => feed.open(notification)}
                    >
                      {hasTarget
                        ? t('customer.openNotification')
                        : t('customer.markRead')}
                    </Button>
                  )}
                </NotificationItem>
              );
            })}
          </List>
          <AppPagination
            current={feed.page}
            total={feed.total}
            pageSize={NOTIFICATIONS_PAGE_SIZE}
            onChange={feed.setPage}
          />
        </>
      )}
    </>
  );
}
