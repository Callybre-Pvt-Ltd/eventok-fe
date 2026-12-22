import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  marketplaceService,
  type ApiServiceAddon,
} from '@/services/marketplaceService';
import type { SmartPackage } from '@/types';
import type { CatalogService } from '@/types/catalog';
import type {
  OneClickDraft,
  OneClickSelection,
} from '@/types/one-click-booking';
import {
  advanceOf,
  selectionFromPackage,
  selectionFromService,
  selectionLineTotal,
  selectionsFromPackageServices,
} from '@/utils/one-click-booking/plan';

const isService = (item: OneClickSelection, serviceId: string): boolean =>
  item.itemType === 'service' && item.id === serviceId;

/** What the customer has picked so far, and the extras on each pick. */
export function usePlanSelections(
  draft: Partial<OneClickDraft> | null,
  allServices: CatalogService[],
) {
  const { t } = useTranslation();
  const [selections, setSelections] = useState<OneClickSelection[]>(
    () => draft?.selections ?? [],
  );
  const [smartPackage, setSmartPackage] = useState<{
    key: string;
    name: string | null;
  } | null>(() =>
    draft?.smartPackageKey
      ? { key: draft.smartPackageKey, name: draft.smartPackageName ?? null }
      : null,
  );
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(
    null,
  );
  const [addonsByService, setAddonsByService] = useState<
    Record<string, ApiServiceAddon[]>
  >({});

  const loadAddons = useCallback(
    async (serviceId: string) => {
      if (addonsByService[serviceId]) return;
      const res = await marketplaceService.listServiceAddons(serviceId);
      setAddonsByService(prev => ({ ...prev, [serviceId]: res.data ?? [] }));
    },
    [addonsByService],
  );

  const toggleService = useCallback(
    (service: CatalogService) => {
      setSmartPackage(null);
      setSelections(prev =>
        prev.some(item => isService(item, service.id))
          ? prev.filter(item => !isService(item, service.id))
          : [
              ...prev,
              selectionFromService(service, t('planner.fallbackCategory')),
            ],
      );
      void loadAddons(service.id);
    },
    [loadAddons, t],
  );

  const toggleExpanded = useCallback(
    (serviceId: string) => {
      if (expandedServiceId === serviceId) {
        setExpandedServiceId(null);
        return;
      }
      void loadAddons(serviceId);
      setExpandedServiceId(serviceId);
    },
    [expandedServiceId, loadAddons],
  );

  const applyPackage = useCallback(
    (pkg: SmartPackage, openUp: boolean) => {
      setSmartPackage({ key: pkg.key, name: pkg.name });
      setSelections(
        pkg.package_id && !openUp
          ? [
              selectionFromPackage(
                pkg,
                pkg.package_id,
                t('planner.packageCategory'),
              ),
            ]
          : selectionsFromPackageServices(pkg, allServices),
      );
    },
    [allServices, t],
  );

  const removeSelection = useCallback((key: string) => {
    setSelections(prev => prev.filter(item => item.key !== key));
  }, []);

  const toggleAddon = useCallback(
    (serviceId: string, addon: ApiServiceAddon) => {
      setSelections(prev =>
        prev.map(item => {
          if (!isService(item, serviceId)) return item;
          const exists = item.addons.some(a => a.addonId === addon.id);
          return {
            ...item,
            addons: exists
              ? item.addons.filter(a => a.addonId !== addon.id)
              : [
                  ...item.addons,
                  {
                    addonId: addon.id,
                    name: addon.name,
                    unitPrice: Number(addon.price) || 0,
                    quantity: 1,
                  },
                ],
          };
        }),
      );
    },
    [],
  );

  const setNotes = useCallback((key: string, notes: string) => {
    setSelections(prev =>
      prev.map(item => (item.key === key ? { ...item, notes } : item)),
    );
  }, []);

  const clear = useCallback(() => {
    setSelections([]);
    setSmartPackage(null);
  }, []);

  const trackCounts = useMemo(
    () =>
      selections.reduce<Record<string, number>>((counts, item) => {
        counts[item.trackId] = (counts[item.trackId] ?? 0) + 1;
        return counts;
      }, {}),
    [selections],
  );

  const total = useMemo(
    () => selections.reduce((sum, item) => sum + selectionLineTotal(item), 0),
    [selections],
  );

  return {
    selections,
    setSelections,
    smartPackageKey: smartPackage?.key ?? null,
    smartPackageName: smartPackage?.name ?? null,
    expandedServiceId,
    addonsByService,
    toggleService,
    toggleExpanded,
    applyPackage,
    removeSelection,
    toggleAddon,
    setNotes,
    clear,
    trackCounts,
    total,
    advance: advanceOf(total),
  };
}
