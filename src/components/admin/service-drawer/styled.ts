import styled from 'styled-components';
import { fontSizes, fontWeight, radii } from '@/theme';

export {
  DrawerBody,
  FooterActions,
  Heading,
  ItemTitle,
} from '@/components/admin/booking-drawer/styled';
export { MutedText } from '@/components/admin/vendor-review/styled';

export const Description = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  line-height: 1.6;
  color: var(--color-text-secondary);
`;

export const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
  gap: 0.5rem;
`;

export const GalleryImage = styled.img`
  width: 100%;
  height: 5rem;
  object-fit: cover;
  border-radius: ${radii.sm};
  border: 1px solid var(--color-border);
`;

export const LineRow = styled.div<{ $strong?: boolean }>`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  font-weight: ${({ $strong }) =>
    $strong ? fontWeight.bold : fontWeight.medium};
  color: ${({ $strong }) =>
    $strong ? 'var(--color-text)' : 'var(--color-text-secondary)'};
`;

export const BulletList = styled.ul`
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;
