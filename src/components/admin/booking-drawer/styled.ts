import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontSizes, fontWeight } from '@/theme';

export {
  Detail,
  DetailGrid,
  DetailLabel,
  DetailValue,
} from '@/components/admin/vendor-review/styled';

export const DrawerBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const Heading = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
`;

export const ItemTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.lg};
  font-weight: ${fontWeight.bold};
  color: var(--color-text);
`;

export const PaymentLink = styled(Link)`
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.bold};
  color: var(--color-primary);
`;

export const FooterActions = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 0.6rem;
`;
