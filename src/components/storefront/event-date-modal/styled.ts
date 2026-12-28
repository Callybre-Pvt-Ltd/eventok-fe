import styled, { css } from 'styled-components';
import { fontFamily, fontSizes, radii } from '@/theme';

export const Intro = styled.p`
  margin: 0 0 0.75rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const CalendarWrap = styled.div`
  .ant-picker-cell-disabled {
    opacity: 0.35;
  }
`;

export const MonthBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.5rem;
`;

export const Month = styled.span`
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Day = styled.span<{ $chosen: boolean }>`
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  margin: 0 auto;
  border-radius: ${radii.full};
  font-size: ${fontSizes.sm};

  .ant-picker-cell:not(.ant-picker-cell-disabled) &:hover {
    background: var(--color-primary-light);
  }

  ${({ $chosen }) =>
    $chosen &&
    css`
      &&,
      .ant-picker-cell:not(.ant-picker-cell-disabled) &:hover {
        background: var(--color-primary);
        color: var(--color-surface);
        font-weight: 700;
      }
    `}
`;
