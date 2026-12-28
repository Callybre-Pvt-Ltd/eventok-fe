import styled from 'styled-components';
import { fontSizes, media, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const CommissionNotice = styled.div`
  padding: 0.75rem 1rem;
  background: var(--color-bg-alt);
  border: 1px solid ${brandColors.success500};
  border-radius: ${radii.md};
  font-size: ${fontSizes.xs};
  color: var(--color-text);
  line-height: 1.5;

  strong {
    color: ${brandColors.success500};
  }
`;

export const AddonList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const AddonRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.65rem 0.85rem;
  background: var(--color-bg-alt);
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  gap: 0.75rem;
`;

export const AddonInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  flex: 1;
`;

export const AddonName = styled.span<{ $inactive?: boolean }>`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${({ $inactive }) =>
    $inactive ? 'var(--color-text-muted)' : 'var(--color-text)'};
  text-decoration: ${({ $inactive }) => ($inactive ? 'line-through' : 'none')};
`;

export const AddonDesc = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;

export const AddonPrice = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: ${brandColors.pink600};
`;

export const AddonActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const AddForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0.85rem;
  background: var(--color-surface);
  border: 1px dashed var(--color-border);
  border-radius: ${radii.md};
`;

export const AddFormRow = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(7rem, 1fr) auto;
  gap: 0.5rem;
  align-items: center;

  .ant-input-number {
    width: 100%;
  }

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EmptyAddons = styled.div`
  padding: 1.25rem;
  text-align: center;
  color: var(--color-text-muted);
  font-size: ${fontSizes.xs};
  background: var(--color-bg-alt);
  border-radius: ${radii.md};
`;
