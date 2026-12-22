import styled from 'styled-components';
import { fontSizes, palette } from '@/theme';

export const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  min-height: 50vh;
  padding: 48px 16px;
  text-align: center;
`;

export const Title = styled.h1`
  margin: 0;
  font-size: ${fontSizes.h3};
  font-weight: 600;
  color: ${palette.text};
`;

export const Text = styled.p`
  margin: 0;
  font-size: ${fontSizes.md};
  color: ${palette.textMuted};
`;
