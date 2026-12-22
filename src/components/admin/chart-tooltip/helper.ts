import type { TooltipContentProps } from 'recharts';

/** Heading and value of the hovered point; null while nothing is hovered. */
export function readTooltip({ active, payload, label }: TooltipContentProps) {
  if (!active || !payload?.length) return null;
  const [item] = payload;
  const row = item.payload as { fullDate?: string; name?: string } | undefined;
  return {
    title: row?.fullDate ?? row?.name ?? String(label ?? ''),
    count: Number(item.value ?? 0),
  };
}
