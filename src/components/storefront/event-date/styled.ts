import styled from 'styled-components';
import { fontSizes, headerAction } from '@/theme';

export const Trigger = styled.button`
  ${headerAction}
  cursor: pointer;
`;

export const Label = styled.span`
  display: grid;
  text-align: left;
  line-height: 1.25;
`;

export const Caption = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 500;
  color: var(--color-text-secondary);
`;

export const Value = styled.span`
  font-weight: 700;
`;
