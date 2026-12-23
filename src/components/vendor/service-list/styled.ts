import styled from 'styled-components';
import { fontSizes, media, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const ServiceTableWrap = styled.div`
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: ${radii.lg};
  overflow-x: auto;
  max-width: 100%;
`;

export const ServiceRow = styled.div`
  display: grid;
  grid-template-columns: 64px 2.5fr 1.2fr 1.5fr 1fr 1fr 50px;
  min-width: 900px;
  align-items: center;
  padding: 1rem 1.25rem;
  gap: 1rem;
  border-bottom: 1px solid var(--color-border);
  transition: background 0.15s ease;
  cursor: pointer;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: var(--color-bg-alt);
  }

  ${media.belowLg} {
    grid-template-columns: 56px 2fr 1.2fr 1.5fr 1fr 40px;
    min-width: 0;
    [data-optional] {
      display: none;
    }
  }

  ${media.belowMd} {
    grid-template-columns: 56px minmax(0, 1fr);
    align-items: start;
    gap: 0.4rem 0.75rem;
    padding: 0.875rem 1rem;
    position: relative;

    > * {
      grid-column: 2;
    }

    > :first-child {
      grid-column: 1;
      grid-row: 1 / span 4;
    }

    > :nth-child(2) {
      padding-right: 2.5rem;
    }

    > :empty {
      display: none;
    }
  }
`;

export const ServiceTableHeader = styled.div`
  display: grid;
  grid-template-columns: 64px 2.5fr 1.2fr 1.5fr 1fr 1fr 50px;
  min-width: 900px;
  padding: 0.75rem 1.25rem;
  gap: 1rem;
  background: var(--color-bg-alt);
  border-bottom: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);

  & > div {
    white-space: nowrap;
  }

  ${media.belowLg} {
    grid-template-columns: 56px 2fr 1.2fr 1.5fr 1fr 40px;
    min-width: 0;
    [data-optional] {
      display: none;
    }
  }

  ${media.belowMd} {
    display: none;
  }
`;

export const Thumbnail = styled.div`
  width: 56px;
  height: 56px;
  border-radius: ${radii.sm};
  overflow: hidden;
  background: var(--color-bg-alt);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-muted);
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ServiceInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

export const ServiceTitleText = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const ServiceSubtext = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const CategoryTag = styled.span`
  display: inline-block;
  padding: 0.2rem 0.55rem;
  background: var(--color-bg-alt);
  color: var(--color-text);
  border-radius: ${radii.sm};
  font-size: ${fontSizes.xs};
  font-weight: 600;
  width: fit-content;
`;

export const PriceBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const PriceMain = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const PriceCustomer = styled.span`
  font-size: ${fontSizes.xs};
  color: ${brandColors.success500};
  font-weight: 600;
`;

export const StatusIndicator = styled.span<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ $status }) =>
    $status === 'PUBLISHED'
      ? brandColors.success500
      : $status === 'ARCHIVED'
      ? brandColors.danger500
      : brandColors.gray600};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export const DateText = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-muted);
`;

export const ActionCell = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;

  ${media.belowMd} {
    position: absolute;
    top: 0.75rem;
    right: 0.5rem;

    .ant-btn {
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: ${radii.sm};
      background: var(--color-bg-alt);
    }
  }
`;
