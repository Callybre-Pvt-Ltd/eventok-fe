import styled from 'styled-components';
import { media } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
`;

export const PackageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
  gap: 1rem;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;
