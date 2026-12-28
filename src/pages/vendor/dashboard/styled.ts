import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const DashboardWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
`;

export const GreetingHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const GreetingEyebrow = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-primary);
`;

export const GreetingTitle = styled.h1`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: clamp(1.6rem, 3.2vw, 2.2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const GreetingSub = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
  line-height: 1.5;
`;

export const MetricsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
  gap: 1rem;

  ${media.belowSm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.625rem;

    > :last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }
`;

export const MetricTile = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1.15rem 1.25rem;
  background: var(--color-surface);
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  transition: all 0.15s ease;

  ${media.belowSm} {
    padding: 0.75rem 0.85rem;
  }

  &:hover {
    border-color: var(--color-border);
    transform: translateY(-1px);
  }
`;

export const MetricLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-secondary);
`;

export const MetricNumber = styled.span<{ $accent?: boolean }>`
  font-size: 1.6rem;
  font-weight: 800;
  color: ${({ $accent }) =>
    $accent ? 'var(--color-primary)' : 'var(--color-text)'};
  font-family: ${fontFamily.body};

  ${media.belowSm} {
    font-size: 1.35rem;
  }
`;

export const MetricSubtext = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-muted);
`;

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1.2fr);
  gap: 1.5rem;

  & > * {
    min-width: 0;
  }

  ${media.belowLg} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const SectionBlock = styled.section`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  background: var(--color-surface);
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  padding: 1.25rem 1.5rem;
`;

export const BlockHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const BlockTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const BookingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const BookingRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 0.85rem;
  background: var(--color-bg-alt);
  border-radius: ${radii.md};
  gap: 0.75rem;
`;

export const BookingInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`;

export const BookingTitle = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const BookingMeta = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
`;

export const PerformanceItem = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  padding: 0.65rem 0;
  border-bottom: 1px solid var(--color-border);
  font-size: ${fontSizes.xs};

  &:last-child {
    border-bottom: none;
  }
`;

export const PerformanceLabel = styled.span`
  color: var(--color-text-secondary);
`;

export const DashboardColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const ActionStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
`;

export const TextLink = styled(Link)`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-primary);
`;
