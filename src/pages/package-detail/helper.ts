import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { usePageSeo } from '@/hooks/seo/use-page-seo';
import { breadcrumbSchema, offerSchema } from '@/utils/seo';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/auth/use-auth';
import { bookingService, catalogService } from '@/services';
import { withNextPath } from '@/utils/auth/auth-return';
import { marketplaceService } from '@/services/marketplaceService';
import type { CustomerAddress } from '@/types';
import type { CatalogService, RecommendationItem } from '@/types/catalog';
import {
  clearPackageDraft,
  readPackageDraft,
  savePackageDraft,
} from '@/utils/storefront/checkout-draft';

interface PackageDraft {
  eventDate: string;
  eventType: string;
  eventTime: string;
  notes: string;
}

export interface PackageDetail {
  id: string;
  name: string;
  description: string;
  vendorName: string;
  price: number;
  customerPrice: number;
  individualTotal: number;
  savings: number;
  services: CatalogService[];
}

export function usePackageDetailPage() {
  const { t } = useTranslation();
  const { packageId = '' } = useParams<{ packageId: string }>();
  const { session } = useAuth();
  const qc = useQueryClient();
  const navigate = useNavigate();
  // What was filled in before signing in is still there afterwards.
  const [draft] = useState(() => readPackageDraft<PackageDraft>(packageId));
  const [eventDate, setEventDate] = useState(draft?.eventDate ?? '');
  const [eventType, setEventType] = useState(draft?.eventType ?? 'Wedding');
  const [eventTime, setEventTime] = useState(draft?.eventTime ?? '');
  const [notes, setNotes] = useState(draft?.notes ?? '');
  const [selectedAddress, setSelectedAddress] =
    useState<CustomerAddress | null>(null);

  const { data, isLoading, error, refetch } = useQuery<PackageDetail | null>({
    queryKey: ['storefront', 'package', packageId],
    queryFn: async () => {
      const res = await marketplaceService.getPackage(packageId);
      if (res.error || !res.data) {
        throw new Error(res.error ?? 'Package not found');
      }
      const pkg = res.data;
      // Each bundled service is resolved so the page can show what is actually included
      // rather than just a price.
      const services = await catalogService.getManyBySlug(pkg.service_ids);
      return {
        id: pkg.id,
        name: pkg.name,
        description: pkg.description ?? '',
        vendorName: pkg.vendor_name ?? '',
        price: Number(pkg.price) || 0,
        customerPrice: Number(pkg.customer_price) || 0,
        individualTotal: Number(pkg.individual_total) || 0,
        savings: Number(pkg.savings) || 0,
        services,
      };
    },
    enabled: Boolean(packageId),
  });

  const pkgServiceIds = (data?.services ?? []).map(s => s.id);
  const { data: recommendations } = useQuery<RecommendationItem[]>({
    queryKey: ['storefront', 'package-recommendations', pkgServiceIds],
    queryFn: async () =>
      (
        await catalogService.getBatchRecommendations(
          pkgServiceIds,
          6,
          data?.services[0]?.categorySlug,
        )
      ).data ?? [],
    enabled: pkgServiceIds.length > 0,
  });

  const packageImages = (data?.services ?? []).flatMap(item =>
    item.images.slice(0, 1),
  );
  usePageSeo(
    data
      ? {
          title: data.name,
          description: data.description,
          image: packageImages[0],
          schema: [
            offerSchema({
              name: data.name,
              description: data.description,
              images: packageImages,
              price: data.customerPrice,
            }),
            breadcrumbSchema([
              { name: t('seo.packagesTitle'), path: ROUTES.PACKAGES },
              { name: data.name, path: `${ROUTES.PACKAGES}/${data.id}` },
            ]),
          ],
        }
      : null,
  );

  const bookMutation = useMutation({
    mutationFn: async () => {
      const res = await bookingService.createDirectBooking({
        package_id: packageId,
        booking_date: eventDate,
        address_id: selectedAddress?.id ?? null,
        event_type: eventType.trim() || null,
        event_time: eventTime || null,
        notes: notes.trim() || null,
      });
      if (res.error || !res.data)
        throw new Error(res.error ?? 'Booking failed');
      return res.data;
    },
    onSuccess: () => {
      clearPackageDraft(packageId);
      void Promise.all([
        qc.invalidateQueries({ queryKey: ['customer-bookings'] }),
        qc.invalidateQueries({ queryKey: ['vendor-bookings'] }),
      ]);
      message.success('Booking request sent — the vendor will confirm shortly');
      navigate(ROUTES.CUSTOMER_BOOKINGS);
    },
    onError: (bookingError: Error) => message.error(bookingError.message),
  });

  const book = useCallback(() => {
    if (!session) {
      savePackageDraft(packageId, {
        eventDate,
        eventType,
        eventTime,
        notes,
      } satisfies PackageDraft);
      navigate(withNextPath(ROUTES.LOGIN, `${ROUTES.PACKAGES}/${packageId}`));
      return;
    }
    if (!eventDate) {
      message.error('Pick the event date first');
      return;
    }
    if (!selectedAddress) {
      message.error('Please select or add an event address first');
      return;
    }
    bookMutation.mutate();
  }, [
    bookMutation,
    eventDate,
    eventTime,
    eventType,
    navigate,
    notes,
    packageId,
    selectedAddress,
    session,
  ]);

  return {
    pkg: data ?? null,
    recommendations: recommendations ?? [],
    isLoading,
    retry: () => void refetch(),
    error: error instanceof Error ? error.message : null,
    eventDate,
    setEventDate,
    eventType,
    setEventType,
    eventTime,
    setEventTime,
    notes,
    setNotes,
    selectedAddress,
    setSelectedAddress,
    book,
    isBooking: bookMutation.isPending,
    isSignedIn: Boolean(session),
    user: session?.user ?? null,
  };
}
