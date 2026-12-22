import styled from 'styled-components';
import { brandColors, fontSizes, radii } from '@/theme';

export {
  ContactLink,
  MetaRow,
  StrongText,
  TagsGroup,
} from '../booking-list/styled';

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
  font-size: ${fontSizes.xs};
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
  border: 1px solid var(--color-border);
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
  background: var(--color-bg-alt);
  border: 1px solid ${brandColors.danger500};
  font-size: ${fontSizes.xs};
  color: var(--color-text);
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
