import styled from 'styled-components';
import type { ThemePalette } from '@/theme';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const OverviewWrap = styled.section<{ $dimmed: boolean }>`
  opacity: ${({ $dimmed }) => ($dimmed ? 0.7 : 1)};
  transition: opacity 0.15s ease;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  min-width: 0;
`;

export const OverviewHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem 1rem;
`;

export const OverviewHeading = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
`;

export const OverviewEyebrow = styled.span`
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-primary);
`;

export const OverviewTitle = styled.h2<{ $palette: ThemePalette }>`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.15rem, 2.2vw, 1.4rem);
  font-weight: 800;
  color: ${({ $palette }) => $palette.text};
  letter-spacing: -0.02em;
`;

export const OverviewSub = styled.p<{ $palette: ThemePalette }>`
  margin: 0;
  font-size: ${fontSizes.xs};
  color: ${({ $palette }) => $palette.textSecondary};
`;

export const ControlsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
`;

export const SegmentedGroup = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem;
  border-radius: ${radii.md};
  background: var(--color-surface);
  border: 1px solid var(--color-border);
`;

export const SegmentBtn = styled.button<{ $active: boolean }>`
  padding: 0.35rem 0.65rem;
  border: none;
  border-radius: ${radii.sm};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'transparent'};
  color: ${({ $active }) =>
    $active ? '#ffffff' : 'var(--color-text-secondary)'};
  font-size: ${fontSizes.xs};
  font-weight: 700;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    color: ${({ $active }) => ($active ? '#ffffff' : 'var(--color-primary)')};
  }
`;

export const ChartCard = styled.div<{ $palette: ThemePalette }>`
  background: ${({ $palette }) => $palette.surface};
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  padding: 1.25rem 1.35rem;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.04),
    0 2px 8px -2px rgba(0, 0, 0, 0.05);

  ${media.belowMd} {
    padding: 1rem;
  }
`;

export const CardHead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const ChartTitle = styled.h3<{ $palette: ThemePalette }>`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: ${({ $palette }) => $palette.text};
`;

export const CardHint = styled.span<{
  $tone?: 'success' | 'neutral' | 'primary';
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.2rem 0.55rem;
  border-radius: ${radii.full};
  font-size: 0.72rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  background: ${({ $tone }) =>
    $tone === 'success'
      ? 'rgba(22, 163, 74, 0.12)'
      : $tone === 'primary'
      ? 'var(--color-primary-light)'
      : 'var(--color-bg-alt)'};
  color: ${({ $tone }) =>
    $tone === 'success'
      ? '#16a34a'
      : $tone === 'primary'
      ? 'var(--color-primary)'
      : 'var(--color-text-secondary)'};
`;

export const ChartBody = styled.div`
  width: 100%;
  height: 230px;
  min-height: 230px;
  min-width: 0;
`;

export const KpiRow = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr));
  gap: 0.85rem;

  ${media.belowSm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.625rem;
  }
`;

export const KpiMeta = styled.span<{ $palette: ThemePalette }>`
  display: block;
  margin-top: 0.35rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: ${({ $palette }) => $palette.textSecondary};
`;

export const ChartGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const WideChart = styled.div`
  grid-column: 1 / -1;
  min-width: 0;
`;

export const DonutLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 1rem;

  ${media.xl} {
    grid-template-columns: minmax(0, 165px) minmax(0, 1fr);
    gap: 1.25rem;
  }
`;

export const DonutWrap = styled.div`
  position: relative;
  width: 100%;
  height: 190px;
  min-width: 0;
`;

export const DonutCenter = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  text-align: center;
`;

export const DonutTotal = styled.span<{ $palette: ThemePalette }>`
  font-family: ${fontFamily.display};
  font-size: 1.45rem;
  font-weight: 800;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  color: ${({ $palette }) => $palette.text};
`;

export const DonutLabel = styled.span<{ $palette: ThemePalette }>`
  font-size: 0.7rem;
  font-weight: 600;
  color: ${({ $palette }) => $palette.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const StatusLegendList = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.5rem;
  min-width: 0;

  @media (min-width: 440px) and (max-width: 1199px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StatusLegendRow = styled.button<{ $clickable?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  min-width: 0;
  padding: 0.5rem 0.75rem;
  border-radius: ${radii.sm};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  color: var(--color-text);
  cursor: ${({ $clickable }) => ($clickable ? 'pointer' : 'default')};
  text-align: left;
  transition: border-color 0.15s ease, background 0.15s ease;

  & > :first-child {
    overflow: hidden;
  }

  &:hover {
    border-color: ${({ $clickable }) =>
      $clickable ? 'var(--color-primary)' : 'var(--color-border)'};
  }
`;

export const LegendLeft = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  flex: 1 1 auto;
  font-size: ${fontSizes.xs};
  font-weight: 600;
  min-width: 0;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const LegendDot = styled.span<{ $color: string }>`
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $color }) => $color};
`;

export const LegendRight = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
  white-space: nowrap;
`;

export const LegendPct = styled.span<{ $palette: ThemePalette }>`
  font-size: 0.7rem;
  font-weight: 600;
  color: ${({ $palette }) => $palette.textMuted};
`;

export const RatioSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
`;

export const RatioTrack = styled.div`
  display: flex;
  width: 100%;
  height: 0.5rem;
  border-radius: ${radii.full};
  overflow: hidden;
  background: var(--color-bg-alt);
`;

export const RatioFill = styled.div<{ $pct: number; $color: string }>`
  width: ${({ $pct }) => `${Math.max(0, Math.min(100, $pct))}%`};
  height: 100%;
  background: ${({ $color }) => $color};
  transition: width 0.25s ease;
`;

export const RatioLegend = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.5rem;
`;

export const TooltipCard = styled.div<{ $palette: ThemePalette }>`
  background: ${({ $palette }) => $palette.surface};
  border: 1px solid ${({ $palette }) => $palette.border};
  border-radius: ${radii.sm};
  padding: 0.5rem 0.75rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
`;

export const TooltipTitle = styled.div<{ $palette: ThemePalette }>`
  font-size: 0.72rem;
  font-weight: 700;
  color: ${({ $palette }) => $palette.textSecondary};
  margin-bottom: 0.15rem;
`;

export const TooltipValue = styled.div<{ $palette: ThemePalette }>`
  font-size: ${fontSizes.sm};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${({ $palette }) => $palette.text};
`;
