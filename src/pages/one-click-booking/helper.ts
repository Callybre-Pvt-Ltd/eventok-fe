import { useCallback, useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService, catalogService } from '@/services';
import {
  buildBookingAddressPayload,
  formatVenueStreetFromAddress,
} from '@/services/addressService';
import {
  marketplaceService,
  type ApiServiceAddon,
} from '@/services/marketplaceService';
import type {
  ConsolidatedBooking,
  ConsolidatedItemInput,
  ConsolidatedPreviewResponse,
  CustomerAddress,
  SmartPackage,
} from '@/types';
import type { CatalogService } from '@/types/catalog';
import { withNextPath } from '@/utils/auth/auth-return';
import {
  clearOneClickDraft,
  readOneClickDraft,
  saveOneClickDraft,
} from '@/utils/storefront/checkout-draft';
import {
  BUDGET_PRESETS,
  matchesCustomizeTrack,
  resolveServiceTrackId,
  WEDDING_CUSTOMIZE_TRACKS,
  type BookingMode,
  type WizardStep,
} from './constants';

const readStoredCity = (): string => {
  try {
    return window.localStorage.getItem('eventok_city') ?? '';
  } catch {
    return '';
  }
};

export interface SelectedAddon {
  addonId: string;
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface OneClickSelection {
  key: string;
  itemType: 'service' | 'package';
  id: string;
  title: string;
  categoryName: string;
  trackId: string;
  price: number;
  advanceAmount: number;
  imageUrl: string | null;
  addons: SelectedAddon[];
  notes: string;
}

export interface OneClickEventDetails {
  eventType: string;
  eventDate: string;
  eventTime: string;
  location: string;
  venueAddress: string;
  pincode: string;
  guestCount: number | null;
  budget: number | null;
  requirements: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
}

interface OneClickDraftState {
  step: WizardStep;
  mode: BookingMode;
  smartPackageKey: string | null;
  smartPackageName: string | null;
  selections: OneClickSelection[];
  details: OneClickEventDetails;
}

const DEFAULT_DETAILS: OneClickEventDetails = {
  eventType: 'Wedding',
  eventDate: '',
  eventTime: '',
  location: '',
  venueAddress: '',
  pincode: '',
  guestCount: 250,
  budget: null,
  requirements: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
};

const toInputs = (items: OneClickSelection[]): ConsolidatedItemInput[] =>
  items.map(item => ({
    service_id: item.itemType === 'service' ? item.id : undefined,
    package_id: item.itemType === 'package' ? item.id : undefined,
    addons: item.addons.map(a => ({
      addon_id: a.addonId,
      quantity: a.quantity,
    })),
    customizations: item.notes.trim()
      ? { customer_preference: item.notes.trim() }
      : undefined,
    notes: item.notes.trim() || undefined,
  }));

const previewKey = (
  items: OneClickSelection[],
  details: OneClickEventDetails,
): string =>
  JSON.stringify([
    items.map(item => [item.id, item.addons.map(addon => addon.addonId)]),
    details.eventDate,
    details.eventType,
    details.location,
    details.guestCount,
  ]);

export function selectionLineTotal(item: OneClickSelection): number {
  const addonsSum = item.addons.reduce(
    (sum, addon) => sum + addon.unitPrice * addon.quantity,
    0,
  );
  return item.price + addonsSum;
}

export function useOneClickBooking(initialDefaultMode: BookingMode = 'smart') {
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const [searchParams] = useSearchParams();
  const { session } = useAuth();
  const qc = useQueryClient();
  const savedDraft = useMemo(() => readOneClickDraft<OneClickDraftState>(), []);

  const urlMode = searchParams.get('mode');
  const urlTrack = searchParams.get('track');

  const resolvedStartMode: BookingMode =
    urlMode === 'custom' || urlMode === 'smart'
      ? urlMode
      : savedDraft?.mode ?? initialDefaultMode;

  const [step, setStep] = useState<WizardStep>(() =>
    savedDraft?.selections?.length && savedDraft?.step && savedDraft.step < 4
      ? savedDraft.step
      : 1,
  );
  const [mode, setMode] = useState<BookingMode>(resolvedStartMode);
  const [smartPackageKey, setSmartPackageKey] = useState<string | null>(
    savedDraft?.smartPackageKey ?? null,
  );
  const [smartPackageName, setSmartPackageName] = useState<string | null>(
    savedDraft?.smartPackageName ?? null,
  );
  const [selections, setSelections] = useState<OneClickSelection[]>(
    () => savedDraft?.selections ?? [],
  );
  const [details, setDetails] = useState<OneClickEventDetails>(() => ({
    ...DEFAULT_DETAILS,
    location: readStoredCity(),
    ...savedDraft?.details,
  }));
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [selectedAddressObj, setSelectedAddressObj] =
    useState<CustomerAddress | null>(null);

  // Smart package browser filters
  const [smartTierFilter, setSmartTierFilter] = useState<string>('all');
  const [smartBudgetFilter, setSmartBudgetFilter] = useState<string>('all');

  // Customize Event filters
  const [activeTrack, setActiveTrack] = useState<string>(urlTrack || 'all');
  const [searchTerm, setSearchTerm] = useState('');
  const [customBudgetId, setCustomBudgetId] = useState<string>('all');
  const [expandedServiceId, setExpandedServiceId] = useState<string | null>(
    null,
  );
  const [addonsCache, setAddonsCache] = useState<
    Record<string, ApiServiceAddon[]>
  >({});

  // Review / Submission state
  const [preview, setPreview] = useState<{
    key: string;
    data: ConsolidatedPreviewResponse;
  } | null>(null);
  const [receipt, setReceipt] = useState<ConsolidatedBooking | null>(null);

  // Sync user profile & city cleanly without overwriting user edits
  useEffect(() => {
    if (!session) return;
    setDetails(prev => ({
      ...prev,
      contactName: prev.contactName || session.user.name || '',
      contactPhone: prev.contactPhone || session.user.phone || '',
      contactEmail: prev.contactEmail || session.user.email || '',
    }));
  }, [session]);

  // Each step starts from its top, not from where the last button was.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  // Persist draft whenever state updates (until order succeeds)
  useEffect(() => {
    if (receipt) return;
    saveOneClickDraft({
      step: step === 4 ? 3 : step,
      mode,
      smartPackageKey,
      smartPackageName,
      selections,
      details,
    } satisfies OneClickDraftState);
  }, [
    details,
    mode,
    receipt,
    selections,
    smartPackageKey,
    smartPackageName,
    step,
  ]);

  const smartPackagesQuery = useQuery({
    queryKey: ['one-click', 'smart-packages'],
    queryFn: async () => {
      const res = await bookingService.getSmartPackages();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const servicesQuery = useQuery({
    queryKey: ['one-click', 'catalog-services'],
    queryFn: async () => {
      const res = await catalogService.list();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const catalogServices = useMemo(
    () => servicesQuery.data ?? [],
    [servicesQuery.data],
  );

  const smartPackages = useMemo(() => {
    const raw = smartPackagesQuery.data ?? [];
    const maxBudget =
      BUDGET_PRESETS.find(b => b.id === smartBudgetFilter)?.max ?? null;

    return raw.filter(pkg => {
      if (smartTierFilter !== 'all' && pkg.tier !== smartTierFilter) {
        return false;
      }
      const total = Number(pkg.estimated_total) || 0;
      if (maxBudget !== null && total > maxBudget) return false;
      return true;
    });
  }, [smartBudgetFilter, smartPackagesQuery.data, smartTierFilter]);

  const filteredCatalogServices = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    const maxBudget =
      BUDGET_PRESETS.find(b => b.id === customBudgetId)?.max ?? null;

    return catalogServices.filter(service => {
      if (!matchesCustomizeTrack(service, activeTrack)) return false;
      if (maxBudget !== null && service.price > maxBudget) return false;
      if (!term) return true;
      return (
        service.title.toLowerCase().includes(term) ||
        service.description.toLowerCase().includes(term) ||
        service.tags.some(tag => tag.toLowerCase().includes(term))
      );
    });
  }, [activeTrack, catalogServices, customBudgetId, searchTerm]);

  const trackSelectionCounts = useMemo(() => {
    const counts: Record<string, number> = { all: selections.length };
    WEDDING_CUSTOMIZE_TRACKS.forEach(t => {
      if (t.id !== 'all') counts[t.id] = 0;
    });
    selections.forEach(item => {
      counts[item.trackId] = (counts[item.trackId] ?? 0) + 1;
    });
    return counts;
  }, [selections]);

  const estimatedTotal = useMemo(
    () => selections.reduce((sum, item) => sum + selectionLineTotal(item), 0),
    [selections],
  );
  const estimatedAdvance = useMemo(
    () => Math.round(estimatedTotal * 0.2),
    [estimatedTotal],
  );

  const loadAddonsForService = useCallback(
    async (serviceId: string) => {
      if (addonsCache[serviceId]) return;
      const res = await marketplaceService.listServiceAddons(serviceId);
      setAddonsCache(prev => ({ ...prev, [serviceId]: res.data ?? [] }));
    },
    [addonsCache],
  );

  const toggleService = useCallback(
    (service: CatalogService) => {
      setSmartPackageKey(null);
      setSmartPackageName(null);
      setSelections(prev => {
        const exists = prev.some(
          item => item.itemType === 'service' && item.id === service.id,
        );
        if (exists) {
          return prev.filter(
            item => !(item.itemType === 'service' && item.id === service.id),
          );
        }
        const trackId = resolveServiceTrackId(service);
        return [
          ...prev,
          {
            key: `service-${service.id}`,
            itemType: 'service',
            id: service.id,
            title: service.title,
            categoryName: service.tags[0] || 'Event Service',
            trackId,
            price: service.price,
            advanceAmount: service.bookingAmount,
            imageUrl: service.images[0] ?? null,
            addons: [],
            notes: '',
          },
        ];
      });
      void loadAddonsForService(service.id);
    },
    [loadAddonsForService],
  );

  const selectSmartPackage = useCallback(
    (pkg: SmartPackage, customizeInstead = false) => {
      setSmartPackageKey(pkg.key);
      setSmartPackageName(pkg.name);

      if (pkg.package_id && !customizeInstead) {
        const total = Number(pkg.estimated_total) || 0;
        const advance = Number(pkg.advance_amount) || Math.round(total * 0.2);
        setSelections([
          {
            key: `package-${pkg.package_id}`,
            itemType: 'package',
            id: pkg.package_id,
            title: pkg.name,
            categoryName: 'Smart Wedding Package',
            trackId: 'decoration',
            price: total,
            advanceAmount: advance,
            imageUrl: pkg.services[0]?.image_url ?? null,
            addons: [],
            notes: '',
          },
        ]);
      } else {
        const items: OneClickSelection[] = pkg.services.map(svc => {
          const price = Number(svc.customer_price) || 0;
          const catalogMatch = catalogServices.find(
            c => c.id === svc.service_id,
          );
          return {
            key: `service-${svc.service_id}`,
            itemType: 'service',
            id: svc.service_id,
            title: svc.title,
            categoryName: svc.category_name || svc.slot_label,
            trackId: catalogMatch
              ? resolveServiceTrackId(catalogMatch)
              : 'decoration',
            price,
            advanceAmount: Math.round(price * 0.2),
            imageUrl: svc.image_url,
            addons: [],
            notes: '',
          };
        });
        setSelections(items);
      }

      setDetails(prev => ({
        ...prev,
        eventType: pkg.event_type || prev.eventType,
      }));

      if (customizeInstead) {
        setMode('custom');
        message.success(
          `Loaded "${pkg.name}" — customize any service or add-ons below.`,
        );
      } else {
        setMode('smart');
        setStep(2);
      }
    },
    [catalogServices],
  );

  const removeSelection = useCallback((key: string) => {
    setSelections(prev => prev.filter(item => item.key !== key));
  }, []);

  const toggleItemAddon = useCallback(
    (serviceId: string, addon: ApiServiceAddon) => {
      const unitPrice = Number(addon.price) || 0;
      setSelections(prev =>
        prev.map(item => {
          if (item.id !== serviceId || item.itemType !== 'service') return item;
          const exists = item.addons.some(a => a.addonId === addon.id);
          const nextAddons = exists
            ? item.addons.filter(a => a.addonId !== addon.id)
            : [
                ...item.addons,
                {
                  addonId: addon.id,
                  name: addon.name,
                  unitPrice,
                  quantity: 1,
                },
              ];
          return { ...item, addons: nextAddons };
        }),
      );
    },
    [],
  );

  const setItemNotes = useCallback((key: string, notes: string) => {
    setSelections(prev =>
      prev.map(item => (item.key === key ? { ...item, notes } : item)),
    );
  }, []);

  const updateDetail = useCallback(
    <K extends keyof OneClickEventDetails>(
      field: K,
      value: OneClickEventDetails[K],
    ) => {
      setDetails(prev => ({ ...prev, [field]: value }));
    },
    [],
  );

  const selectSavedAddress = useCallback((address: CustomerAddress) => {
    setSelectedAddressId(address.id);
    setSelectedAddressObj(address);
    setDetails(prev => ({
      ...prev,
      location: address.city,
      pincode: address.pincode,
      venueAddress: formatVenueStreetFromAddress(address),
      contactName: address.fullName || prev.contactName,
      contactPhone: address.mobileNumber || prev.contactPhone,
    }));
  }, []);

  const clearSavedAddress = useCallback(() => {
    setSelectedAddressId(null);
    setSelectedAddressObj(null);
  }, []);

  // An availability answer only counts for the exact plan it was asked about.
  const planKey = previewKey(selections, details);
  const previewData = preview?.key === planKey ? preview.data : null;

  const previewMutation = useMutation({
    mutationFn: async (items: OneClickSelection[]) => {
      const res = await bookingService.previewConsolidatedBooking({
        event_date: details.eventDate || null,
        event_type: details.eventType || 'Wedding',
        location: details.location.trim() || null,
        guest_count: details.guestCount,
        items: toInputs(items),
      });
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Failed to verify availability');
      }
      return { key: previewKey(items, details), data: res.data };
    },
    onSuccess: result => {
      setPreview(result);
      setStep(3);
    },
    onError: (err: Error) => {
      // Back to the details, where the check can be started again.
      setStep(2);
      message.error(err.message);
    },
  });

  // Automatically compute live preview when returning from Login on Step 3
  useEffect(() => {
    if (
      step === 3 &&
      !previewData &&
      !previewMutation.isPending &&
      selections.length > 0
    ) {
      previewMutation.mutate(selections);
    }
  }, [previewData, previewMutation, selections, step]);

  const validateAndCheckAvailability = useCallback(() => {
    if (selections.length === 0) {
      message.warning('Select at least one service or Smart Package first.');
      setStep(1);
      return;
    }
    if (!details.eventDate) {
      message.warning('Choose your event date to check vendor availability.');
      return;
    }
    if (!details.location.trim()) {
      message.warning('Enter your event city / location.');
      return;
    }
    previewMutation.mutate(selections);
  }, [details.eventDate, details.location, previewMutation, selections]);

  const submitMutation = useMutation({
    mutationFn: async () => {
      const addrPayload = buildBookingAddressPayload(selectedAddressObj, {
        fullName: details.contactName,
        mobileNumber: details.contactPhone,
        venueAddress: details.venueAddress,
        city: details.location,
        pincode: details.pincode,
      });
      const res = await bookingService.createConsolidatedBooking({
        source_mode: mode === 'smart' ? 'smart_package' : 'custom_event',
        smart_package_key: smartPackageKey,
        smart_package_name: smartPackageName,
        event_type: details.eventType || 'Wedding',
        event_date: details.eventDate,
        event_time: details.eventTime || null,
        address_id: addrPayload.address_id,
        address_snapshot: addrPayload.address_snapshot,
        venue_address: details.venueAddress.trim() || null,
        location: details.location.trim(),
        pincode: details.pincode.trim() || null,
        guest_count: details.guestCount,
        budget: details.budget,
        requirements: details.requirements.trim() || null,
        contact_name: details.contactName.trim() || null,
        contact_phone: details.contactPhone.trim() || null,
        contact_email: details.contactEmail.trim() || null,
        items: toInputs(selections),
      });
      if (res.error || !res.data) {
        throw new Error(
          res.error ?? 'Unable to submit consolidated booking request',
        );
      }
      return res.data;
    },
    onSuccess: created => {
      clearOneClickDraft();
      setReceipt(created);
      setStep(4);
      void Promise.all([
        qc.invalidateQueries({ queryKey: ['customer-consolidated-bookings'] }),
        qc.invalidateQueries({ queryKey: ['customer-bookings'] }),
        qc.invalidateQueries({ queryKey: ['vendor-bookings'] }),
      ]);
      message.success('Consolidated booking request submitted!');
    },
    onError: (err: Error) => {
      message.error(err.message);
    },
  });

  const submitConsolidated = useCallback(() => {
    if (!session) {
      saveOneClickDraft({
        step: 3,
        mode,
        smartPackageKey,
        smartPackageName,
        selections,
        details,
      } satisfies OneClickDraftState);
      navigate(withNextPath(ROUTES.LOGIN, `${pathname}${search}`));
      return;
    }
    if (!details.contactName.trim() || details.contactPhone.trim().length < 8) {
      message.warning('Please enter a valid contact name and mobile number.');
      setStep(2);
      return;
    }
    submitMutation.mutate();
  }, [
    details,
    mode,
    navigate,
    pathname,
    search,
    selections,
    session,
    smartPackageKey,
    smartPackageName,
    submitMutation,
  ]);

  const removeAndRepreview = useCallback(
    (itemId: string) => {
      const next = selections.filter(s => s.id !== itemId);
      setSelections(next);
      if (next.length === 0) {
        setPreview(null);
        setStep(1);
        return;
      }
      previewMutation.mutate(next);
    },
    [previewMutation, selections],
  );

  const resetPlanner = useCallback(() => {
    clearOneClickDraft();
    setReceipt(null);
    setPreview(null);
    setSelections([]);
    setSmartPackageKey(null);
    setSmartPackageName(null);
    setDetails({ ...DEFAULT_DETAILS, location: readStoredCity() });
    setStep(1);
  }, []);

  return {
    step,
    setStep,
    mode,
    setMode,
    smartPackageName,
    smartTierFilter,
    setSmartTierFilter,
    smartBudgetFilter,
    setSmartBudgetFilter,
    smartPackages,
    smartPackagesLoading: smartPackagesQuery.isLoading,
    smartPackagesFailed: smartPackagesQuery.isError,
    retrySmartPackages: () => void smartPackagesQuery.refetch(),
    selectSmartPackage,
    activeTrack,
    setActiveTrack,
    searchTerm,
    setSearchTerm,
    customBudgetId,
    setCustomBudgetId,
    catalogServices: filteredCatalogServices,
    servicesLoading: servicesQuery.isLoading,
    servicesFailed: servicesQuery.isError,
    retryServices: () => void servicesQuery.refetch(),
    selections,
    trackSelectionCounts,
    estimatedTotal,
    estimatedAdvance,
    toggleService,
    removeSelection,
    expandedServiceId,
    setExpandedServiceId,
    addonsCache,
    loadAddonsForService,
    toggleItemAddon,
    setItemNotes,
    details,
    updateDetail,
    selectedAddressId,
    selectSavedAddress,
    clearSavedAddress,
    validateAndCheckAvailability,
    isCheckingAvailability: previewMutation.isPending,
    previewData,
    submitConsolidated,
    isSubmitting: submitMutation.isPending,
    isSignedIn: Boolean(session),
    removeAndRepreview,
    receipt,
    resetPlanner,
  };
}
