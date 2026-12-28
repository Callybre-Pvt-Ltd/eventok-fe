export const AVAILABILITY = {
  AVAILABLE: { tone: 'positive', labelKey: 'planner.available' },
  ON_REQUEST: { tone: 'pending', labelKey: 'planner.onRequest' },
  UNAVAILABLE: { tone: 'negative', labelKey: 'planner.unavailable' },
} as const;
