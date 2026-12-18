import styled from 'styled-components';
import { fontSizes, media } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const FilterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  flex: 1;
  min-width: 0;

  @media (max-width: 767px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const SearchInputWrap = styled.div`
  flex: 1 1 240px;
  min-width: 0;
  max-width: 360px;

  @media (max-width: 767px) {
    flex: none;
    width: 100%;
    max-width: 100%;
  }
`;

export const StatusFilterWrap = styled.div`
  width: 220px;
  flex-shrink: 0;

  .ant-select {
    width: 100%;
  }

  @media (max-width: 767px) {
    width: 100%;
  }
`;

export const DesktopTableWrap = styled.div`
  ${media.belowMd} {
    display: none;
  }
`;

export const MobileBookingList = styled.div`
  display: none;

  ${media.belowMd} {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
  }
`;

export const MobileBookingCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
  cursor: pointer;
`;

export const MobileCardHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const MobileCardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid var(--color-border);

  .ant-btn {
    min-height: 40px;
    flex: 1 1 auto;
  }
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const MetaRow = styled.div`
  font-size: 0.75rem;
  color: #64748b;
  margin-top: 0.15rem;

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
`;

export const DrawerSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid #f1f5f9;

  &:last-child {
    border-bottom: none;
  }

  [data-theme='dark'] & {
    border-bottom-color: var(--color-border);
  }
`;

export const DrawerLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;

  [data-theme='dark'] & {
    color: var(--color-text-muted);
  }
`;

export const DrawerValue = styled.span`
  font-size: ${fontSizes.sm};
  color: #0f172a;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const ContactNotice = styled.div<{ $revealed?: boolean }>`
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  background: ${({ $revealed }) => ($revealed ? '#f0fdf4' : '#f8fafc')};
  border: 1px solid ${({ $revealed }) => ($revealed ? '#bbf7d0' : '#e2e8f0')};
  font-size: ${fontSizes.xs};
  color: ${({ $revealed }) => ($revealed ? '#166534' : '#64748b')};

  [data-theme='dark'] & {
    background: ${({ $revealed }) =>
      $revealed ? 'rgba(16, 185, 129, 0.15)' : 'var(--color-surface-elevated)'};
    border-color: ${({ $revealed }) =>
      $revealed ? 'rgba(16, 185, 129, 0.35)' : 'var(--color-border)'};
    color: ${({ $revealed }) =>
      $revealed ? '#34d399' : 'var(--color-text-secondary)'};
  }
`;

export const RefundNotice = styled.div`
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  font-size: ${fontSizes.xs};
  color: #991b1b;
  line-height: 1.4;

  [data-theme='dark'] & {
    background: rgba(239, 68, 68, 0.15);
    border-color: rgba(239, 68, 68, 0.3);
    color: #fca5a5;
  }
`;
