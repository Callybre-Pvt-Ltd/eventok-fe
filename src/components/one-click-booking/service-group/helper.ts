import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { usePlanCatalog } from '@/hooks/one-click-booking/use-plan-catalog';
import type { usePlanSelections } from '@/hooks/one-click-booking/use-plan-selections';

export interface ServiceGroupProps {
  group: ReturnType<typeof usePlanCatalog>['services']['groups'][number];
  plan: ReturnType<typeof usePlanSelections>;
}

/** Enough to compare, without burying the kinds of service further down. */
const FIRST_SHOWN = 4;

export function useServiceGroup(group: ServiceGroupProps['group']) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const visible = open ? group.services : group.services.slice(0, FIRST_SHOWN);

  return {
    t,
    visible,
    hidden: group.services.length - visible.length,
    showAll: () => setOpen(true),
  };
}
