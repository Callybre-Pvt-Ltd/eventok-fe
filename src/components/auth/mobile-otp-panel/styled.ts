import styled from 'styled-components';
import type { ThemePalette } from '@/theme';
import { fontSizes, radii, spacing } from '@/theme';

export const PanelWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

export const FieldLabel = styled.label<{ $palette: ThemePalette }>`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${({ $palette }) => $palette.text};
`;

export const PhoneInput = styled.input<{ $palette: ThemePalette }>`
  width: 100%;
  min-height: 46px;
  padding: 0.75rem 1rem;
  border: 1.5px solid ${({ $palette }) => $palette.border};
  border-radius: ${radii.lg};
  font-size: ${fontSizes.md};
  font-family: inherit;
  background: ${({ $palette }) => $palette.surface};
  color: ${({ $palette }) => $palette.text};
  outline: none;
  transition: border-color 0.25s, box-shadow 0.25s;

  &:focus {
    border-color: ${({ $palette }) => $palette.primary};
    box-shadow: 0 0 0 4px ${({ $palette }) => $palette.primary}18;
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

export const FieldHint = styled.span<{ $palette: ThemePalette }>`
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textMuted};
`;

export const AlertBox = styled.div<{ $palette: ThemePalette }>`
  color: ${({ $palette }) => $palette.error};
  font-size: ${fontSizes.sm};
  padding: 0.75rem 0.9rem;
  background: ${({ $palette }) => $palette.error}12;
  border: 1px solid ${({ $palette }) => $palette.error}30;
  border-radius: ${radii.md};
  line-height: 1.45;
`;

export const NoticeBox = styled.div<{ $palette: ThemePalette }>`
  color: ${({ $palette }) => $palette.textSecondary};
  font-size: ${fontSizes.sm};
  padding: 0.75rem 0.9rem;
  background: ${({ $palette }) => $palette.primaryLight};
  border-radius: ${radii.md};
  line-height: 1.45;
`;

export const ActionRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const TextLinkBtn = styled.button<{ $palette: ThemePalette }>`
  background: none;
  border: none;
  padding: 0.25rem 0;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${({ $palette }) => $palette.primary};
  cursor: pointer;

  &:disabled {
    color: ${({ $palette }) => $palette.textMuted};
    cursor: not-allowed;
  }
`;
