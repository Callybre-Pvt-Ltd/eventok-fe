import type { ReactNode } from 'react';
import { usePortalPalette } from './helper';
import { PageEyebrow, PageHeader, PageLead, PageTitle } from './styled';

interface AdminPageHeaderProps {
  eyebrow: string;
  title: string;
  lead: string;
  extra?: ReactNode;
}

export function AdminPageHeader({
  eyebrow,
  title,
  lead,
  extra,
}: AdminPageHeaderProps) {
  const { palette } = usePortalPalette();

  return (
    <PageHeader>
      <div>
        <PageEyebrow>{eyebrow}</PageEyebrow>
        <PageTitle $palette={palette}>{title}</PageTitle>
        <PageLead $palette={palette}>{lead}</PageLead>
      </div>
      {extra}
    </PageHeader>
  );
}
