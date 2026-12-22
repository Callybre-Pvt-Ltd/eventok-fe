import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export * from '../booking-card/styled';

export const ConsolidatedRef = styled.code`
  padding: 0.15rem 0.55rem;
  border-radius: ${radii.sm};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: ${fontSizes.xs};
  font-weight: 800;
`;

export const SubItemsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
`;

export const SubItemCard = styled.div`
  padding: 0.65rem 0.8rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
`;

export const SubItemRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const RefHeaderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.3rem;
`;

export const ModeLabel = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text-secondary);
`;

export const SubItemTitle = styled.strong`
  font-size: ${fontSizes.sm};
  color: var(--color-text);
`;

export const SubItemMeta = styled.div`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  margin-top: 0.15rem;
`;
