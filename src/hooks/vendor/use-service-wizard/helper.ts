import { useCallback, useEffect, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { SERVICE_CHANGE_QUERIES } from '@/constants/vendor-services';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { categoryService, vendorService } from '@/services';
import type { VendorApiService } from '@/services/vendorService';
import { scrollToTop } from '@/utils/scroll';
import {
  clearServiceDraft,
  readServiceDraft,
  saveServiceDraft,
  type ServiceDraft,
} from '@/utils/vendor-service-draft';
import {
  EMPTY_SERVICE,
  estimatePrice,
  servicePrice,
  toFormValues,
  toServicePayload,
  type ServiceFormValues,
} from '@/utils/vendor-services';

export const WIZARD_STEPS = [
  'basics',
  'pricing',
  'included',
  'addons',
  'photos',
  'policies',
  'review',
] as const;
export const TOTAL_STEPS = WIZARD_STEPS.length;

type LoadState = 'loading' | 'ready' | 'failed';

interface PendingDraft {
  draft: ServiceDraft;
  service: VendorApiService | null;
}

const isSame = (a: ServiceFormValues, b: ServiceFormValues) =>
  JSON.stringify(a) === JSON.stringify(b);

export function useServiceWizard() {
  const { t } = useTranslation();
  const { serviceId: routeServiceId } = useParams<{ serviceId?: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const vendorState = useMyVendor();
  const { vendorId, isApproved } = vendorState;
  const isEditing = Boolean(routeServiceId);

  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [pendingDraft, setPendingDraft] = useState<PendingDraft | null>(null);
  const [service, setService] = useState<VendorApiService | null>(null);
  const [values, setValues] = useState<ServiceFormValues>(EMPTY_SERVICE);
  const [savedValues, setSavedValues] =
    useState<ServiceFormValues>(EMPTY_SERVICE);
  const [step, setStep] = useState(1);
  const [maxUnlocked, setMaxUnlocked] = useState(1);
  const [saving, setSaving] = useState(false);
  const [published, setPublished] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const categoriesQuery = useQuery({
    queryKey: ['categories', 'active'],
    queryFn: async () => {
      const res = await categoryService.getAll();
      if (res.error) throw new Error(res.error);
      return res.data ?? [];
    },
  });

  const status = service?.status ?? 'DRAFT';
  const isDraft = status === 'DRAFT';
  const isDirty = !isSame(values, savedValues);

  const openService = useCallback((loaded: VendorApiService) => {
    const loadedValues = toFormValues(loaded);
    setService(loaded);
    setValues(loadedValues);
    setSavedValues(loadedValues);
    setMaxUnlocked(TOTAL_STEPS);
  }, []);

  useEffect(() => {
    if (!routeServiceId && !vendorId) return;
    let active = true;

    const load = async () => {
      if (routeServiceId) {
        const res = await vendorService.getService(routeServiceId);
        if (!active) return;
        if (res.data) openService(res.data);
        setLoadState(res.data ? 'ready' : 'failed');
        return;
      }
      const draft = readServiceDraft(vendorId);
      if (draft?.serviceId) {
        // Published or deleted since: the leftover copy must not come back to life.
        const res = await vendorService.getService(draft.serviceId);
        if (!active) return;
        if (res.data?.status === 'DRAFT') {
          setPendingDraft({ draft, service: res.data });
        } else {
          clearServiceDraft(vendorId);
        }
      } else if (draft) {
        setPendingDraft({ draft, service: null });
      }
      setLoadState('ready');
    };

    void load();
    return () => {
      active = false;
    };
  }, [routeServiceId, vendorId, openService, loadAttempt]);

  // A new service is also kept on this device until it is published or discarded.
  useEffect(() => {
    if (isEditing || published || pendingDraft || loadState !== 'ready') return;
    if (isSame(values, EMPTY_SERVICE)) return;
    saveServiceDraft(vendorId, { serviceId: service?.id ?? null, values });
  }, [
    isEditing,
    published,
    pendingDraft,
    loadState,
    values,
    service?.id,
    vendorId,
  ]);

  useEffect(() => {
    scrollToTop();
  }, [step, published]);

  const refresh = () =>
    Promise.all(
      SERVICE_CHANGE_QUERIES.map(queryKey =>
        queryClient.invalidateQueries({ queryKey }),
      ),
    );

  const exit = () => navigate(ROUTES.VENDOR_SERVICES);

  /** First thing that stops these values from being saved, and the step that fixes it. */
  const findProblem = (upToStep: number) => {
    if (!values.categoryId || !values.title.trim()) {
      return { step: 1, text: t('vendor.wizard_basicsMissing') };
    }
    if (upToStep >= 2 && !values.price) {
      return { step: 2, text: t('vendor.wizard_priceMissing') };
    }
    if (upToStep >= 3 && values.includedItems.some(i => !i.name.trim())) {
      return { step: 3, text: t('vendor.wizard_itemNameMissing') };
    }
    return null;
  };

  const showProblem = (problem: { step: number; text: string }) => {
    message.error(problem.text);
    setStep(problem.step);
  };

  const save = async (nextStatus?: string): Promise<boolean> => {
    if (service && !nextStatus && !isDirty) return true;
    setSaving(true);
    const payload = toServicePayload(values);
    const res = service
      ? await vendorService.updateService(service.id, {
          ...payload,
          ...(nextStatus ? { status: nextStatus } : {}),
        })
      : await vendorService.createService(vendorId, payload);
    setSaving(false);
    if (res.error || !res.data) {
      message.error(res.error ?? t('vendor.wizard_saveFailed'));
      return false;
    }
    setService(res.data);
    setSavedValues(values);
    void refresh();
    return true;
  };

  /** Saves what is on screen before moving; the API needs a price to create a service. */
  const goTo = async (target: number) => {
    if (saving || target === step || target > Math.max(maxUnlocked, step + 1)) {
      return;
    }
    if (target > step || service) {
      const problem = findProblem(Math.max(step, target - 1));
      if (problem) {
        showProblem(problem);
        return;
      }
    }
    if ((service || step >= 2) && values.price && !(await save())) return;
    setMaxUnlocked(current => Math.max(current, target));
    setStep(target);
  };

  const finish = async () => {
    const problem = findProblem(TOTAL_STEPS);
    if (problem) {
      showProblem(problem);
      return;
    }
    if (!(await save(isDraft ? 'PUBLISHED' : undefined))) return;
    clearServiceDraft(vendorId);
    if (isDraft) {
      setPublished(true);
      return;
    }
    message.success(t('vendor.wizard_changesSaved'));
    exit();
  };

  const saveAndExit = async () => {
    setLeaving(false);
    const problem = findProblem(TOTAL_STEPS);
    if (problem) {
      if (service) {
        showProblem(problem);
        return;
      }
      // Too little for the API to store yet, so it waits on this device.
      if (!isSame(values, EMPTY_SERVICE)) {
        message.info(t('vendor.wizard_keptOnDevice'));
      }
      exit();
      return;
    }
    if (!(await save())) return;
    clearServiceDraft(vendorId);
    message.success(
      isDraft ? t('vendor.wizard_draftSaved') : t('vendor.wizard_changesSaved'),
    );
    exit();
  };

  const discard = async () => {
    if (!isEditing) {
      clearServiceDraft(vendorId);
      if (service) {
        setSaving(true);
        const res = await vendorService.deleteService(service.id);
        setSaving(false);
        if (res.error) {
          message.error(res.error);
          return;
        }
        void refresh();
      }
    }
    setLeaving(false);
    exit();
  };

  return {
    t,
    loadState:
      vendorState.isError && !vendorId ? ('failed' as const) : loadState,
    retryLoad: () => {
      vendorState.refetch();
      setLoadState('loading');
      setLoadAttempt(attempt => attempt + 1);
    },
    pendingDraft,
    continueDraft: () => {
      if (!pendingDraft) return;
      if (pendingDraft.service) openService(pendingDraft.service);
      setValues(pendingDraft.draft.values);
      setPendingDraft(null);
    },
    startNew: () => {
      clearServiceDraft(vendorId);
      setPendingDraft(null);
    },
    values,
    update: (patch: Partial<ServiceFormValues>) =>
      setValues(current => ({ ...current, ...patch })),
    categories: categoriesQuery.data ?? [],
    categoriesLoading: categoriesQuery.isLoading,
    serviceId: service?.id ?? null,
    pricing:
      service && !isDirty ? servicePrice(service) : estimatePrice(values.price),
    step,
    maxUnlocked,
    goTo,
    goNext: () => goTo(step + 1),
    goBack: () => setStep(current => Math.max(1, current - 1)),
    canContinue:
      step === 1
        ? Boolean(values.categoryId && values.title.trim())
        : step === 2
        ? Boolean(values.price)
        : true,
    isEditing,
    isDraft,
    isLive: status === 'PUBLISHED',
    isApproved,
    isSaved: Boolean(service) && !isDirty,
    saving,
    published,
    finish,
    saveAndExit,
    leaving,
    requestClose: () => {
      const nothingToLose = isEditing
        ? !isDirty
        : isSame(values, EMPTY_SERVICE);
      if (nothingToLose) exit();
      else setLeaving(true);
    },
    keepEditing: () => setLeaving(false),
    discard,
    exit,
    createAnother: () => navigate(`${ROUTES.VENDOR_SERVICES}/new`),
  };
}

export type ServiceWizard = ReturnType<typeof useServiceWizard>;
