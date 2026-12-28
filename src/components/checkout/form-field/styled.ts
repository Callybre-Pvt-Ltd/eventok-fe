import styled from 'styled-components';
import { fontSizes } from '@/theme';
import { brandColors } from '@/theme/brand';

export const FieldWrap = styled.div`
  display: grid;
  align-content: start;
  gap: 0.375rem;
  min-width: 0;

  .ant-picker,
  .ant-select,
  .ant-input-number {
    width: 100%;
  }
`;

export const FieldLabel = styled.label`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
`;

export const Optional = styled.span`
  margin-left: 0.35rem;
  font-weight: 400;
  color: var(--color-text-muted);
`;

export const ErrorMessage = styled.span`
  font-size: ${fontSizes.caption};
  color: ${brandColors.danger700};
`;
