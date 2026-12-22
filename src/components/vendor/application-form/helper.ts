import { useMemo, useState } from 'react';
import { Form } from 'antd';
import { useTranslation } from 'react-i18next';
import { getAllStates, getCitiesByState } from '@/constants/indiaLocations';
import { useApplicationDocuments } from '@/components/vendor/application-documents/helper';
import { useAuth } from '@/hooks/auth/use-auth';
import { vendorService } from '@/services/vendorService';
import type { User, VendorPrivate } from '@/types';
import {
  clearVendorApplicationDraft,
  readVendorApplicationDraft,
  saveVendorApplicationDraft,
} from '@/utils/storefront/checkout-draft';

export interface ApplicationValues {
  business_name: string;
  description?: string;
  experience_years?: number;
  state?: string;
  city: string;
  address?: string;
  owner_name: string;
  mobile_number: string;
  aadhaar_number?: string;
  pan_number?: string;
  gstin?: string;
}

const STEP_FIELDS: (keyof ApplicationValues)[][] = [
  [
    'business_name',
    'description',
    'experience_years',
    'state',
    'city',
    'address',
  ],
  ['owner_name', 'mobile_number', 'aadhaar_number', 'pan_number', 'gstin'],
  [],
];
const LAST_STEP = STEP_FIELDS.length - 1;

const trimmed = (value?: string) => value?.trim() || undefined;

const toPayload = (values: ApplicationValues) => ({
  business_name: values.business_name.trim(),
  description: trimmed(values.description) ?? null,
  experience_years: values.experience_years ?? undefined,
  state: trimmed(values.state) ?? null,
  city: trimmed(values.city),
  address: trimmed(values.address) ?? null,
  owner_name: trimmed(values.owner_name),
  mobile_number: trimmed(values.mobile_number),
  aadhaar_number: trimmed(values.aadhaar_number)?.replace(/\s/g, ''),
  pan_number: trimmed(values.pan_number)?.toUpperCase(),
  gstin: trimmed(values.gstin)?.toUpperCase() ?? null,
});

const fromVendor = (vendor: VendorPrivate): Partial<ApplicationValues> => ({
  business_name: vendor.businessName,
  description: vendor.description,
  experience_years: vendor.experience || undefined,
  state: vendor.state || undefined,
  city: vendor.city,
  address: vendor.address,
  owner_name: vendor.ownerName,
  mobile_number: vendor.mobileNumber,
  gstin: vendor.gstin,
});

/** An account without a name is given its email prefix, which is not an owner's name. */
const realName = (user?: User) =>
  user && user.name !== user.email.split('@')[0] ? user.name : undefined;

/** First step that owns a field the API complained about, so the fix is on screen. */
const stepForError = (error: string) => {
  const index = STEP_FIELDS.findIndex(fields =>
    fields.some(field => error.includes(field)),
  );
  if (index >= 0) return index;
  return /aadhaar|pan\b/i.test(error) ? 1 : null;
};

export function useApplicationForm(
  vendor: VendorPrivate | null,
  onSubmitted: () => Promise<void>,
) {
  const { t } = useTranslation();
  const { session } = useAuth();
  const [form] = Form.useForm<ApplicationValues>();
  const documents = useApplicationDocuments(vendor?.id);
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDocumentErrors, setShowDocumentErrors] = useState(false);
  // Known once the application is saved, so a retry never creates it twice.
  const [savedVendorId, setSavedVendorId] = useState(vendor?.id ?? null);

  const initialValues = useMemo<Partial<ApplicationValues>>(
    () =>
      vendor
        ? fromVendor(vendor)
        : {
            owner_name: realName(session?.user),
            mobile_number: session?.user.phone,
            city: session?.user.city,
            ...readVendorApplicationDraft<ApplicationValues>(),
          },
    [session?.user, vendor],
  );

  const state = Form.useWatch('state', form);
  const states = useMemo(
    () => getAllStates().map(({ name }) => ({ value: name, label: name })),
    [],
  );
  const cities = useMemo(() => {
    const match = getAllStates().find(item => item.name === state);
    return match
      ? getCitiesByState(match.id).map(({ name }) => ({ value: name }))
      : [];
  }, [state]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const goTo = (next: number) => {
    setError(null);
    setStep(next);
    scrollToTop();
  };

  /** Errors show above the form, so bring them into view. */
  const fail = (reason: string) => {
    setError(reason);
    scrollToTop();
  };

  const save = async (values: ApplicationValues): Promise<string | null> => {
    const payload = toPayload(values);
    const res = savedVendorId
      ? await vendorService.updateVendor(savedVendorId, payload)
      : await vendorService.createProfile(payload);
    if (res.error || !res.data) {
      const reason = res.error ?? t('vendor.becomeVendorFailed');
      const target = stepForError(reason);
      if (target !== null) setStep(target);
      fail(reason.replace(/^\w+: /, ''));
      return null;
    }
    setSavedVendorId(res.data.id);
    return res.data.id;
  };

  const submit = async () => {
    if (documents.missing.length > 0) {
      setShowDocumentErrors(true);
      fail(t('onboarding.documentsMissing'));
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      // `true` includes the earlier steps, whose fields are no longer on screen.
      const vendorId = await save(form.getFieldsValue(true));
      if (!vendorId) return;
      if (!(await documents.uploadAll(vendorId))) {
        fail(t('onboarding.uploadFailed'));
        return;
      }
      if (vendor?.status === 'rejected') {
        const res = await vendorService.resubmitApplication();
        if (res.error) {
          fail(res.error);
          return;
        }
      }
      clearVendorApplicationDraft();
      await onSubmitted();
    } finally {
      setSubmitting(false);
    }
  };

  /** Runs once the fields on screen are valid; the form shows its own errors otherwise. */
  const next = async () => {
    if (step === LAST_STEP) await submit();
    else goTo(step + 1);
  };

  const persistDraft = () => {
    if (vendor) return;
    // Identity numbers are never written to browser storage.
    const {
      aadhaar_number: _aadhaar,
      pan_number: _pan,
      ...draft
    } = form.getFieldsValue(true) as ApplicationValues;
    saveVendorApplicationDraft(draft);
  };

  return {
    t,
    form,
    initialValues,
    persistDraft,
    step,
    stepItems: ['Business', 'Identity', 'Documents'].map(key => ({
      title: t(`onboarding.step${key}`),
    })),
    isLast: step === LAST_STEP,
    back: () => goTo(step - 1),
    next,
    submitting,
    error,
    states,
    cities,
    documents,
    showDocumentErrors,
    isEdit: Boolean(vendor),
    maskedAadhaar: vendor?.maskedAadhaar,
    maskedPan: vendor?.maskedPan,
  };
}
