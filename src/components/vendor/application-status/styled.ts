import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  palette,
  radii,
  shadows,
  spacing,
} from '@/theme';

export const Card = styled.section`
  display: grid;
  gap: ${spacing.md};
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid ${palette.border};
  border-radius: ${radii.lg};
  background: ${palette.surface};
  box-shadow: ${shadows.sm};
  font-family: ${fontFamily.body};
`;

export const NextTitle = styled.h2`
  margin: ${spacing.sm} 0 0;
  color: ${palette.text};
  font-size: ${fontSizes.lg};
  font-weight: 700;
`;

export const Next = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  margin: 0;
  padding-left: ${spacing.lg};
  color: ${palette.textSecondary};
  font-size: ${fontSizes.sm};
  list-style: disc;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${spacing.sm};
`;
