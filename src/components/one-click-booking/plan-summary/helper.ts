import type {
  OneClickSelection,
  UpdateEventDetail,
} from '@/types/one-click-booking';

export interface PlanSummaryProps {
  selections: OneClickSelection[];
  total: number;
  advance: number;
  budget: number | null;
  onUpdateDetail: UpdateEventDetail;
  onRemove: (key: string) => void;
  onContinue: () => void;
}

export const budgetProgress = (total: number, budget: number | null) =>
  budget
    ? {
        percent: Math.min(100, Math.round((total / budget) * 100)),
        over: total > budget,
        gap: Math.abs(budget - total),
      }
    : null;
