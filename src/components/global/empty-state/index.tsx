import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { useEmptyState } from './helper';
import {
  EmptyActionSlot,
  EmptyDesc,
  EmptyIcon,
  EmptyTitle,
  EmptyWrap,
} from './styled';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  action?: ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const { Icon } = useEmptyState(icon);

  return (
    <EmptyWrap $palette={palette}>
      <EmptyIcon $palette={palette}>
        <Icon size={28} />
      </EmptyIcon>
      <EmptyTitle $palette={palette}>{title ?? t('common.empty')}</EmptyTitle>
      {description && <EmptyDesc $palette={palette}>{description}</EmptyDesc>}
      {action ? <EmptyActionSlot>{action}</EmptyActionSlot> : null}
    </EmptyWrap>
  );
}
