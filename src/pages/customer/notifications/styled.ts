import styled from 'styled-components';
import { fontSizes } from '@/theme';
import { ListItem } from '@/components/ui/portal-primitives/styled';

export * from '@/components/ui/portal-primitives/styled';

export const HeaderRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const NotificationItem = styled(ListItem)<{ $unread: boolean }>`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  border-left: 3px solid
    ${({ $unread }) =>
      $unread ? 'var(--color-primary)' : 'var(--color-border)'};
`;

export const NotificationBody = styled.div`
  flex: 1 1 240px;
  min-width: 0;
`;

export const NotificationTime = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;
