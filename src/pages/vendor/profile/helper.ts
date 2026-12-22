import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Form, message } from 'antd';
import { useTranslation } from 'react-i18next';
import { vendorQueryKey } from '@/constants/vendorApplication';
import { useAuth } from '@/hooks/auth/use-auth';
import { useMyVendor } from '@/hooks/vendor/use-my-vendor';
import { authService, vendorService } from '@/services';

export interface VendorProfileValues {
  name: string;
  business_name: string;
  owner_name?: string;
  mobile_number?: string;
  aadhaar_number?: string;
  pan_number?: string;
  gstin?: string;
  city?: string;
  state?: string;
  address?: string;
  description?: string;
  experience_years?: number;
}

const trimmed = (value?: string) => value?.trim() || undefined;

export function useVendorProfile() {
  const { t } = useTranslation();
  const { session, refreshSession } = useAuth();
  const queryClient = useQueryClient();
  const [form] = Form.useForm<VendorProfileValues>();
  const vendorState = useMyVendor();
  const { vendor } = vendorState;
  const user = session?.user;

  const save = useMutation({
    mutationFn: async (values: VendorProfileValues) => {
      if (!vendor) return;
      const nameRes = await authService.updateMe({
        full_name: trimmed(values.name),
      });
      if (nameRes.error) throw new Error(nameRes.error);
      const res = await vendorService.updateVendor(vendor.id, {
        business_name: trimmed(values.business_name),
        owner_name: trimmed(values.owner_name),
        mobile_number: trimmed(values.mobile_number),
        aadhaar_number: trimmed(values.aadhaar_number)?.replace(/\s/g, ''),
        pan_number: trimmed(values.pan_number),
        gstin: trimmed(values.gstin) ?? null,
        city: trimmed(values.city),
        state: trimmed(values.state) ?? null,
        address: trimmed(values.address) ?? null,
        description: trimmed(values.description) ?? null,
        experience_years: values.experience_years ?? 0,
      });
      if (res.error) throw new Error(res.error);
    },
    onSuccess: async () => {
      form.setFieldsValue({ aadhaar_number: '', pan_number: '' });
      message.success(t('vendor.profileSaved'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: vendorQueryKey(user?.id) }),
        refreshSession(),
      ]);
    },
    onError: (error: Error) => message.error(error.message),
  });

  return {
    form,
    fillState: (state?: string) => {
      if (state) form.setFieldValue('state', state);
    },
    vendor,
    email: user?.email,
    initialValues: {
      name: user?.name ?? '',
      business_name: vendor?.businessName ?? '',
      owner_name: vendor?.ownerName,
      mobile_number: vendor?.mobileNumber,
      gstin: vendor?.gstin,
      city: vendor?.city || user?.city,
      state: vendor?.state,
      address: vendor?.address,
      description: vendor?.description,
      experience_years: vendor?.experience ?? 0,
    } satisfies VendorProfileValues,
    save,
    isLoading: vendorState.isLoading,
    refetch: vendorState.refetch,
  };
}
