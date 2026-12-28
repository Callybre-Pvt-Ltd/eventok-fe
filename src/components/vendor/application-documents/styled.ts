import styled from 'styled-components';
import { fontFamily, fontSizes, media, palette, radii, spacing } from '@/theme';

export const List = styled.div`
  display: grid;
  gap: ${spacing.sm};
`;

export const Row = styled.div<{ $invalid: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  padding: ${spacing.md};
  border: 1px solid
    ${({ $invalid }) => ($invalid ? palette.error : palette.border)};
  border-radius: ${radii.md};
  background: ${palette.surface};
  font-family: ${fontFamily.body};

  ${media.belowSm} {
    flex-direction: column;
    align-items: stretch;
  }
`;

export const Copy = styled.div`
  display: grid;
  gap: ${spacing.xs};
  min-width: 0;
`;

export const Name = styled.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  color: ${palette.text};
  font-size: ${fontSizes.sm};
  font-weight: 600;
`;

export const Tag = styled.span`
  color: ${palette.textSecondary};
  font-size: ${fontSizes.xs};
  font-weight: 500;
`;

export const Hint = styled.span`
  color: ${palette.textSecondary};
  font-size: ${fontSizes.xs};
`;

export const Received = styled.span`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  color: ${palette.success};
  font-size: ${fontSizes.xs};
  font-weight: 600;
`;
