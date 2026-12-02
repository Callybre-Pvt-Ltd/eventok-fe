import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useAuth } from '@/hooks/auth/use-auth';
import { categoryService, vendorService } from '@/services';
import type { VendorApiService as ApiService } from '@/services/vendorService';
import { ROUTES } from '@/constants/routes';
import type { Category } from '@/types';
import type { IncludedItem } from '@/types/catalog';
import { MAX_SERVICE_IMAGES } from '@/constants/servicePresets';

export const STEP_LABELS = [
  'Basics',
  'Pricing',
  "What's included",
  'Add-ons',
  'Photos',
  'Policies',
  'Review',
] as const;

export const TOTAL_STEPS = STEP_LABELS.length;

const ESTIMATED_COMMISSION_PERCENT = 3;
const ESTIMATED_ADVANCE_PERCENT = 20;

export interface ServiceImage {
  id: string;
  image_url: string;
  display_order: number;
  is_color_customizable?: boolean;
  customizable_elements?: string[];
}

function toLegacyStrings(items: IncludedItem[]): string[] {
  return items
    .map(item =>
      item.quantity?.trim()
        ? `${item.quantity.trim()} · ${item.name.trim()}`
        : item.name.trim(),
    )
    .filter(Boolean);
}

function hydrateIncludedItems(
  structured?: IncludedItem[],
  legacy?: string[],
): IncludedItem[] {
  if (structured?.length) {
    return structured.map(item => ({
      name: item.name,
      quantity: item.quantity ?? null,
      category: item.category ?? null,
    }));
  }
  return (legacy ?? []).map(line => {
    const parts = line.split('·').map(p => p.trim());
    if (parts.length === 2 && parts[0] && parts[1]) {
      return { name: parts[1], quantity: parts[0], category: null };
    }
    return { name: line, quantity: null, category: null };
  });
}

export function useServiceWizard() {
  const { serviceId: routeServiceId } = useParams<{ serviceId?: string }>();
  const navigate = useNavigate();
  const { session } = useAuth();
  const queryClient = useQueryClient();
  const sessionVendorId = session?.user.vendorId ?? '';
  const meQuery = useQuery({
    queryKey: ['vendor', 'me'],
    queryFn: async () => (await vendorService.getMe()).data,
    enabled: !sessionVendorId && Boolean(session?.user.id),
  });
  const vendorId = sessionVendorId || meQuery.data?.id || '';
  const isEditing = !!routeServiceId;

  const [step, setStep] = useState(1);
  const [maxUnlocked, setMaxUnlocked] = useState(1);
  const [serviceId, setServiceId] = useState<string | null>(
    routeServiceId ?? null,
  );
  const [liveService, setLiveService] = useState<ApiService | null>(null);
  const [loadingInitial, setLoadingInitial] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [publishedJustNow, setPublishedJustNow] = useState(false);
  const [draftSavedJustNow, setDraftSavedJustNow] = useState(false);

  const [categoryId, setCategoryId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [whatsIncluded, setWhatsIncluded] = useState<string[]>([]);
  const [includedItems, setIncludedItems] = useState<IncludedItem[]>([]);
  const [goodToKnow, setGoodToKnow] = useState<string[]>([]);
  const [cancellationPolicy, setCancellationPolicy] = useState<string[]>([]);
  const [cancelWindow, setCancelWindow] = useState('48 hours');
  const [refundType, setRefundType] = useState('100% full refund');

  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    categoryService.getAll().then(res => setCategories(res.data ?? []));
  }, []);

  // Load existing service if editing
  useEffect(() => {
    if (!routeServiceId) {
      // Check local draft
      try {
        const saved = localStorage.getItem(`eventok_draft_${vendorId}`);
        if (saved) {
          const draft = JSON.parse(saved);
          if (draft.title) {
            setTitle(draft.title || '');
            setCategoryId(draft.categoryId || '');
            setDescription(draft.description || '');
            setPrice(draft.price || '');
            const hydrated = hydrateIncludedItems(
              draft.includedItems,
              draft.whatsIncluded,
            );
            setIncludedItems(hydrated);
            setWhatsIncluded(toLegacyStrings(hydrated));
            setGoodToKnow(draft.goodToKnow || []);
            setCancellationPolicy(draft.cancellationPolicy || []);
            if (draft.cancelWindow) setCancelWindow(draft.cancelWindow);
            if (draft.serviceId) setServiceId(draft.serviceId);
            setDraftSavedJustNow(true);
          }
        }
      } catch {
        // ignore parse error
      }
      return;
    }

    vendorService.getService(routeServiceId).then(res => {
      if (res.error || !res.data) {
        setLoadingInitial(false);
        message.error(res.error ?? 'Could not load this service');
        navigate(ROUTES.VENDOR_SERVICES);
        return;
      }
      const s = res.data;
      setLiveService(s);
      setCategoryId(s.category_id);
      setTitle(s.title);
      setDescription(s.description ?? '');
      setPrice(String(s.starting_price));
      const hydrated = hydrateIncludedItems(s.included_items, s.whats_included);
      setIncludedItems(hydrated);
      setWhatsIncluded(toLegacyStrings(hydrated));
      setGoodToKnow(s.good_to_know ?? []);
      setCancellationPolicy(s.cancellation_policy ?? []);
      setMaxUnlocked(TOTAL_STEPS);
      setLoadingInitial(false);
    });
  }, [routeServiceId, navigate, vendorId]);

  const updateIncludedItems = (next: IncludedItem[]) => {
    setIncludedItems(next);
    setWhatsIncluded(toLegacyStrings(next));
  };

  // Persist draft to local storage on key changes
  useEffect(() => {
    if (isEditing) return;
    if (!title && !price && !categoryId) return;
    try {
      localStorage.setItem(
        `eventok_draft_${vendorId}`,
        JSON.stringify({
          serviceId,
          categoryId,
          title,
          description,
          price,
          whatsIncluded,
          includedItems,
          goodToKnow,
          cancellationPolicy,
          cancelWindow,
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // ignore
    }
  }, [
    isEditing,
    vendorId,
    serviceId,
    categoryId,
    title,
    description,
    price,
    whatsIncluded,
    includedItems,
    goodToKnow,
    cancellationPolicy,
    cancelWindow,
  ]);

  const canSubmitBasics =
    categoryId.trim().length > 0 && title.trim().length > 0;
  const canSubmitPricing = Number(price) > 0;

  const pricePreview = useMemo(() => {
    const base = Number(price) || 0;
    const commission = Math.round((base * ESTIMATED_COMMISSION_PERCENT) / 100);
    const customerTotal = base + commission;
    const advance = Math.round(
      (customerTotal * ESTIMATED_ADVANCE_PERCENT) / 100,
    );
    return {
      base,
      commission,
      customerTotal,
      advance,
      remaining: customerTotal - advance,
    };
  }, [price]);

  const authoritativePricing = liveService
    ? {
        base: Number(liveService.starting_price),
        commission: Number(liveService.commission_amount ?? 0),
        customerTotal: Number(
          liveService.customer_price ?? liveService.starting_price,
        ),
      }
    : null;

  const unlock = (next: number) => setMaxUnlocked(m => Math.max(m, next));

  const createDraft = async (): Promise<boolean> => {
    if (!vendorId) {
      message.error(
        'Vendor profile not loaded yet — please complete your vendor profile first.',
      );
      return false;
    }
    setSaving(true);
    const res = await vendorService.createService(vendorId, {
      category_id: categoryId,
      title: title.trim(),
      description: description.trim() || undefined,
      starting_price: Number(price),
      included_items: includedItems.length ? includedItems : undefined,
      whats_included: includedItems.length
        ? toLegacyStrings(includedItems)
        : undefined,
      good_to_know: goodToKnow.length ? goodToKnow : undefined,
      cancellation_policy: cancellationPolicy.length
        ? cancellationPolicy
        : undefined,
    });
    setSaving(false);
    if (res.error || !res.data) {
      message.error(res.error ?? 'Could not create service');
      return false;
    }
    setServiceId(res.data.id);
    setLiveService(res.data);
    queryClient.invalidateQueries({ queryKey: ['vendor', 'services'] });
    queryClient.invalidateQueries({ queryKey: ['vendor-services-count'] });
    setDraftSavedJustNow(true);
    return true;
  };

  const patchDraft = async (
    payload: Partial<{
      title: string;
      description: string;
      starting_price: number;
      category_id: string;
      whats_included: string[];
      included_items: IncludedItem[];
      good_to_know: string[];
      cancellation_policy: string[];
      status: string;
    }>,
  ): Promise<boolean> => {
    if (!serviceId) return true;
    // The API rejects explicit nulls, so only send the fields that actually have a value.
    const body = Object.fromEntries(
      Object.entries(payload).filter(([, value]) => value !== undefined),
    );
    setSaving(true);
    const res = await vendorService.updateService(serviceId, body);
    setSaving(false);
    if (res.error || !res.data) {
      message.error(res.error ?? 'Could not save changes');
      return false;
    }
    setLiveService(res.data);
    setDraftSavedJustNow(true);
    return true;
  };

  const buildCancellationPolicy = () => {
    const cleaned = cancellationPolicy.filter(
      line => !line.startsWith('Free cancellation up to '),
    );
    return [
      `Free cancellation up to ${cancelWindow} before event (${refundType}).`,
      ...cleaned,
    ];
  };

  const normalizeIncluded = (items: IncludedItem[]): IncludedItem[] =>
    items
      .filter(item => item.name.trim().length > 0)
      .map(item => ({
        name: item.name.trim(),
        quantity: item.quantity?.trim() || null,
        category: item.category?.trim() || null,
      }));

  const buildFullUpdatePayload = (status?: string) => {
    const cleanItems = normalizeIncluded(includedItems);
    return {
      category_id: categoryId || undefined,
      title: title.trim() || undefined,
      description: description.trim() || undefined,
      starting_price: Number(price) > 0 ? Number(price) : undefined,
      included_items: cleanItems,
      whats_included: toLegacyStrings(cleanItems),
      good_to_know: goodToKnow,
      cancellation_policy: buildCancellationPolicy(),
      status,
    };
  };

  const saveStepFields = async (currentStep: number): Promise<boolean> => {
    if (!serviceId) return true;
    if (currentStep === 1 && canSubmitBasics) {
      return patchDraft({
        category_id: categoryId,
        title: title.trim(),
        description: description.trim() || undefined,
      });
    }
    if (currentStep === 2 && canSubmitPricing) {
      return patchDraft({ starting_price: Number(price) });
    }
    if (currentStep === 3) {
      if (includedItems.some(item => !item.name.trim())) {
        message.error(
          'Please enter a name for every included item or remove blank rows.',
        );
        return false;
      }
      const cleanItems = normalizeIncluded(includedItems);
      return patchDraft({
        included_items: cleanItems,
        whats_included: toLegacyStrings(cleanItems),
      });
    }
    if (currentStep === 6) {
      return patchDraft({
        good_to_know: goodToKnow,
        cancellation_policy: buildCancellationPolicy(),
      });
    }
    return true;
  };

  const goNext = async () => {
    if (step === 1) {
      if (!canSubmitBasics) {
        message.error('Pick a category and give your service a name');
        return;
      }
      if (serviceId) {
        const ok = await saveStepFields(1);
        if (!ok) return;
      }
      unlock(2);
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!canSubmitPricing) {
        message.error('Enter a service price greater than zero');
        return;
      }
      const ok = serviceId ? await saveStepFields(2) : await createDraft();
      if (!ok) return;
      unlock(3);
      setStep(3);
      return;
    }
    if (step === 3) {
      const ok = await saveStepFields(3);
      if (!ok) return;
      unlock(4);
      setStep(4);
      return;
    }
    if (step === 6) {
      const ok = await saveStepFields(6);
      if (!ok) return;
      unlock(7);
      setStep(7);
      return;
    }
    unlock(step + 1);
    setStep(s => Math.min(TOTAL_STEPS, s + 1));
  };

  const goBack = () => setStep(s => Math.max(1, s - 1));

  const goToStep = async (target: number) => {
    if (!isEditing && target > maxUnlocked) return;
    if (serviceId && target !== step) {
      const ok = await saveStepFields(step);
      if (!ok) return;
    }
    setStep(target);
  };

  const publish = async () => {
    if (!canSubmitBasics) {
      message.error('Pick a category and give your service a name');
      return;
    }
    if (!canSubmitPricing) {
      message.error('Enter a service price greater than zero');
      return;
    }
    if (includedItems.some(item => !item.name.trim())) {
      message.error(
        'Please enter a name for every included item or remove blank rows.',
      );
      return;
    }
    const ok = await patchDraft(buildFullUpdatePayload('PUBLISHED'));
    if (!ok) return;
    setPublishedJustNow(true);
    try {
      localStorage.removeItem(`eventok_draft_${vendorId}`);
    } catch {
      // ignore
    }
    queryClient.invalidateQueries({ queryKey: ['vendor', 'services'] });
    queryClient.invalidateQueries({ queryKey: ['vendor-services-count'] });
    queryClient.invalidateQueries({ queryKey: ['storefront'] });
    queryClient.invalidateQueries({ queryKey: ['marketplace'] });
    message.success('Service published — customers can book it');
  };

  /** Persist whatever has been entered so far, then leave. Without the patch the button
   *  claimed to have saved a draft that only existed in local storage. */
  const saveAndExit = async () => {
    if (serviceId) {
      const ok = await patchDraft(buildFullUpdatePayload());
      if (!ok) return;
      queryClient.invalidateQueries({ queryKey: ['vendor', 'services'] });
      queryClient.invalidateQueries({ queryKey: ['vendor-services-count'] });
      queryClient.invalidateQueries({ queryKey: ['storefront'] });
      queryClient.invalidateQueries({ queryKey: ['marketplace'] });
      message.success('Draft saved');
    }
    navigate(ROUTES.VENDOR_SERVICES);
  };

  return {
    step,
    setStep: goToStep,
    maxUnlocked,
    isEditing,
    loadingInitial,
    saving,
    serviceId,
    vendorId,
    publishedJustNow,
    draftSavedJustNow,
    categories,
    categoryId,
    setCategoryId,
    title,
    setTitle,
    description,
    setDescription,
    price,
    setPrice,
    whatsIncluded,
    setWhatsIncluded,
    includedItems,
    setIncludedItems: updateIncludedItems,
    goodToKnow,
    setGoodToKnow,
    cancellationPolicy,
    setCancellationPolicy,
    cancelWindow,
    setCancelWindow,
    refundType,
    setRefundType,
    pricePreview,
    authoritativePricing,
    liveService,
    goNext,
    goBack,
    publish,
    saveAndExit,
    maxImages: MAX_SERVICE_IMAGES,
  };
}

export type ServiceWizard = ReturnType<typeof useServiceWizard>;
