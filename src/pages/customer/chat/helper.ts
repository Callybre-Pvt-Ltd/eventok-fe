import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message as toast } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/auth/use-auth';
import { chatService } from '@/services';

const REFRESH_MS = 15_000;

export function useCustomerChat() {
  const { t } = useTranslation();
  const { session } = useAuth();
  const userId = session?.user.id ?? '';
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState('');

  const threadQuery = useQuery({
    queryKey: ['chat-thread', userId],
    queryFn: async () => {
      const res = await chatService.getSupportThread();
      if (res.error) throw new Error(res.error);
      return res.data;
    },
    enabled: Boolean(userId),
  });
  const threadId = threadQuery.data?.id ?? '';

  const messagesQuery = useQuery({
    queryKey: ['messages', threadId],
    queryFn: async () => {
      const res = await chatService.getMessages(threadId);
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
    enabled: Boolean(threadId),
    refetchInterval: REFRESH_MS,
  });

  const sendMutation = useMutation({
    mutationFn: async (content: string) => {
      const res = await chatService.sendMessage({
        threadId,
        senderId: userId,
        senderRole: 'customer',
        content,
      });
      if (res.error) throw new Error(res.error);
    },
    onSuccess: () => {
      setDraft('');
      void queryClient.invalidateQueries({ queryKey: ['messages', threadId] });
    },
    // The draft stays in the box so nothing the customer typed is lost.
    onError: () => toast.error(t('customer.chatSendFailed')),
  });

  const content = draft.trim();

  return {
    hasThread: Boolean(threadId),
    messages: messagesQuery.data ?? [],
    draft,
    setDraft,
    canSend: Boolean(content),
    isSending: sendMutation.isPending,
    send: () => {
      if (content && !sendMutation.isPending) sendMutation.mutate(content);
    },
    isLoading: threadQuery.isLoading || messagesQuery.isLoading,
    isError: threadQuery.isError || messagesQuery.isError,
    refetch: () => {
      void threadQuery.refetch();
      if (threadId) void messagesQuery.refetch();
    },
    userId,
  };
}
