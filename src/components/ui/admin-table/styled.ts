import styled, { css } from 'styled-components';
import { fontSizes, media, radii, segmentButton, segmentGroup } from '@/theme';
import { brandColors } from '@/theme/brand';

export const AdminTableCard = styled.div`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: ${radii.lg};
  overflow: hidden;
  margin-top: 0.5rem;

  /* Reset table container */
  .ant-table-wrapper {
    overflow-x: auto;
  }

  .ant-table {
    background: transparent;
    font-size: ${fontSizes.sm};
  }

  /* Table Header */
  .ant-table-thead > tr > th {
    background: var(--color-bg) !important;
    color: var(--color-text-secondary) !important;
    font-size: ${fontSizes.caption} !important;
    font-weight: 600 !important;
    border-bottom: 1px solid var(--color-border) !important;
    padding: 12px 18px !important;
    white-space: nowrap;

    &::before {
      display: none !important; /* Hide AntD column dividers */
    }
  }

  /* Table Body */
  .ant-table-tbody > tr:not(.ant-table-measure-row) > td {
    padding: 14px 18px !important;
    border-bottom: 1px solid var(--color-border-light) !important;
    font-size: ${fontSizes.sm};
    color: var(--color-text);
    vertical-align: middle;
  }

  .ant-table-tbody > tr:last-child > td {
    border-bottom: none !important;
  }

  .ant-table-tbody > tr:hover > td {
    background: var(--color-bg) !important;
  }

  /* Pagination Bar */
  .ant-pagination {
    margin: 0 !important;
    padding: 14px 18px !important;
    border-top: 1px solid var(--color-border-light);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.35rem;

    ${media.belowSm} {
      justify-content: center !important;
      padding: 12px 8px !important;
    }
  }

  .ant-pagination-item-active {
    border-color: var(--color-primary) !important;
    background: var(--color-primary-light) !important;
    a {
      color: var(--color-primary) !important;
      font-weight: 700;
    }
  }
`;

export const AdminToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;

  ${media.belowSm} {
    flex-direction: column;
    align-items: stretch;
    gap: 0.85rem;
  }
`;

export const AdminToolbarLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 280px;
  flex-wrap: wrap;

  ${media.belowMd} {
    min-width: 0;
    width: 100%;
  }

  ${media.belowSm} {
    min-width: 0;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 0.6rem;

    .ant-input-affix-wrapper,
    .ant-select {
      width: 100% !important;
    }
  }
`;

export const AdminToolbarRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;

  ${media.belowSm} {
    width: 100%;
    justify-content: flex-start;
  }
`;

export const FilterGroup = styled.div`
  ${segmentGroup}
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  ${segmentButton}
`;

const PILL_COLORS = {
  success: css`
    background: ${brandColors.success50};
    color: ${brandColors.success700};
  `,
  warning: css`
    background: ${brandColors.warning50};
    color: ${brandColors.warning700};
  `,
  error: css`
    background: ${brandColors.danger50};
    color: ${brandColors.danger700};
  `,
  info: css`
    background: var(--color-accent-soft);
    color: var(--color-accent);
  `,
  neutral: css`
    background: var(--color-bg-alt);
    color: var(--color-text-secondary);
  `,
};

export const StatusPill = styled.span<{
  $variant: keyof typeof PILL_COLORS;
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.2rem 0.6rem;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.xs};
  font-weight: 600;
  white-space: nowrap;
  ${({ $variant }) => PILL_COLORS[$variant] ?? PILL_COLORS.neutral}

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export const CellStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

export const CellPrimary = styled.span`
  font-weight: 600;
  color: var(--color-text);
  font-size: ${fontSizes.sm};
  line-height: 1.35;
`;

export const CellSecondary = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  line-height: 1.3;
`;

export const PriceCellText = styled.span<{ $accent?: boolean }>`
  font-weight: 700;
  font-size: ${fontSizes.sm};
  font-variant-numeric: tabular-nums;
  color: ${({ $accent }) =>
    $accent ? brandColors.success700 : 'var(--color-text)'};
  text-align: right;
  display: block;
`;
