import styled from 'styled-components';
import { Button } from 'antd';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const HeaderWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 1.25rem;
`;

export const PageSubtitle = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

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
  flex: 1 1 260px;
  min-width: 0;
  max-width: 380px;

  @media (max-width: 767px) {
    flex: none;
    width: 100%;
    max-width: 100%;
  }
`;

export const StatusFilterWrap = styled.div`
  width: 240px;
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

  .ant-table-row {
    cursor: pointer;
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
  border-radius: ${radii.md};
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

export const CardTitle = styled.div`
  font-family: ${fontFamily.display};
  font-weight: 700;
  font-size: ${fontSizes.md};
  color: var(--color-text);
  margin-top: 0.2rem;
`;

export const CellStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const StrongText = styled.strong`
  color: var(--color-text);
  font-weight: 700;
`;

export const MetaRow = styled.div`
  font-size: 0.78rem;
  color: var(--color-text-secondary);
  line-height: 1.45;
  overflow-wrap: anywhere;
`;

export const TagsGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: center;
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
`;

export const TableActionBtn = styled(Button)`
  min-height: 36px;
  padding-inline: 0.875rem;
  border-radius: ${radii.sm};
  font-weight: 600;
`;

export const MobileCardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.75rem;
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
  color: var(--color-primary);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const DrawerSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.9rem 0;
  border-bottom: 1px solid var(--color-border-light);

  &:last-child {
    border-bottom: none;
  }
`;

export const DrawerHeaderMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const DrawerLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
`;

export const DrawerValue = styled.div`
  font-size: ${fontSizes.sm};
  color: var(--color-text);
  line-height: 1.5;
`;

export const AddressCardBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.75rem 0.9rem;
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.sm};
  color: var(--color-text);
`;

export const PricingCardBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.85rem 1rem;
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  font-size: ${fontSizes.sm};
`;

export const PricingRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  color: var(--color-text-secondary);
`;

export const PricingRowDivider = styled(PricingRow)`
  border-top: 1px dashed var(--color-border);
  padding-top: 0.45rem;
  color: var(--color-text);
  font-weight: 700;
`;

export const SwatchGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const SwatchDot = styled.span<{ $color: string }>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  border: 1px solid rgba(0, 0, 0, 0.2);
  display: inline-block;
`;

export const PreviewThumb = styled.img`
  width: 100%;
  max-height: 10.5rem;
  object-fit: cover;
  border-radius: ${radii.sm};
  border: 1px solid var(--color-border);
`;

export const RefundNotice = styled.div`
  padding: 0.75rem 0.9rem;
  border-radius: ${radii.sm};
  background: #fef2f2;
  border: 1px solid #fecaca;
  font-size: ${fontSizes.xs};
  color: #991b1b;
  line-height: 1.5;
`;

export const DrawerFooterActions = styled.div`
  margin-top: 1.25rem;
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;

  .ant-btn {
    min-height: 44px;
    flex: 1 1 140px;
    font-weight: 700;
  }
`;

export const ModalSelectWrap = styled.div`
  .ant-select {
    width: 100%;
  }
`;
