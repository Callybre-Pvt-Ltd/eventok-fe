import { Button, Input } from 'antd';
import { MessageSquare } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/global/empty-state';
import { ErrorState } from '@/components/global/error-state';
import { LoadingState } from '@/components/global/loading-state';
import { usePortalPalette } from '@/components/ui/portal-primitives/helper';
import { ROUTES } from '@/constants/routes';
import { useCustomerChat } from './helper';
import {
  ChatInput,
  ChatWrap,
  MessageBubble,
  Messages,
  PageTitle,
} from './styled';

export default function CustomerChatPage() {
  const { t } = useTranslation();
  const { palette } = usePortalPalette();
  const chat = useCustomerChat();

  if (chat.isLoading) return <LoadingState />;
  if (chat.isError) {
    return (
      <ErrorState
        message={t('customer.chatLoadError')}
        onRetry={chat.refetch}
      />
    );
  }

  return (
    <>
      <PageTitle $palette={palette}>{t('customer.chatWithAdmin')}</PageTitle>
      {chat.hasThread ? (
        <ChatWrap>
          <Messages $palette={palette}>
            {chat.messages.length === 0 && (
              <EmptyState description={t('customer.noMessages')} />
            )}
            {chat.messages.map(message => (
              <MessageBubble
                key={message.id}
                $palette={palette}
                $own={message.senderId === chat.userId}
              >
                {message.content}
              </MessageBubble>
            ))}
          </Messages>
          <ChatInput>
            <Input
              value={chat.draft}
              onChange={event => chat.setDraft(event.target.value)}
              onPressEnter={chat.send}
              placeholder={t('customer.chatPlaceholder')}
              size="large"
            />
            <Button
              type="primary"
              size="large"
              loading={chat.isSending}
              disabled={!chat.canSend}
              onClick={chat.send}
            >
              {t('customer.chatSend')}
            </Button>
          </ChatInput>
        </ChatWrap>
      ) : (
        <EmptyState
          icon={MessageSquare}
          title={t('customer.chatNoRoomTitle')}
          description={t('customer.chatNoRoomBody')}
          action={
            <Link to={ROUTES.CUSTOMER_BOOKINGS}>
              <Button type="primary">{t('customer.viewBookings')}</Button>
            </Link>
          }
        />
      )}
    </>
  );
}
