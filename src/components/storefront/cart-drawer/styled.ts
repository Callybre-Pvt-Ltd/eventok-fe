import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, fontSizes, iconButton, radii } from '@/theme';

export const Lines = styled.ul`
  display: grid;
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Line = styled.li`
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr) auto;
  align-items: center;
  gap: 0.875rem;
`;

export const PhotoWrap = styled.div`
  position: relative;
  width: 4rem;
  height: 4rem;
  overflow: hidden;
  border-radius: ${radii.control};
  background: var(--color-bg-alt);
`;

export const LineBody = styled.div`
  display: grid;
  gap: 0.1rem;
  min-width: 0;
`;

export const LineTitle = styled(Link)`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  line-height: 1.35;
  color: var(--color-text);
  overflow-wrap: anywhere;

  &:hover {
    color: var(--color-primary-hover);
  }
`;

export const LineExtra = styled.span`
  font-size: ${fontSizes.caption};
  color: var(--color-text-secondary);
`;

export const LinePrice = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const Remove = styled.button`
  ${iconButton}
`;

export const Actions = styled.div`
  display: grid;
  gap: 0.625rem;
  padding: 0.5rem 0 max(0.25rem, env(safe-area-inset-bottom));
`;

export const Total = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  font-size: ${fontSizes.md};
  color: var(--color-text);

  strong {
    font-family: ${fontFamily.display};
    font-size: ${fontSizes.lg};
  }
`;
