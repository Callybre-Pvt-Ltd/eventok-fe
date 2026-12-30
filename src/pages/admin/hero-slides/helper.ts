import { useCallback, useEffect, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { message } from 'antd';
import { useTranslation } from 'react-i18next';
import { SERVICE_IMAGE_TYPES } from '@/constants/vendor-services';
import {
  adminService,
  type AdminHeroSlide,
  type HeroSlideFormInput,
} from '@/services/adminService';
import { isTooLarge, maxPickedMb } from '@/utils/compress-image';

export const DESTINATION_OPTIONS = [
  { label: 'All Services (/shop)', value: '/shop' },
  { label: 'Wedding (/shop?event=wedding)', value: '/shop?event=wedding' },
  { label: 'Birthday (/shop?event=birthday)', value: '/shop?event=birthday' },
  {
    label: 'Corporate (/shop?event=corporate)',
    value: '/shop?event=corporate',
  },
  { label: 'Packages (/packages)', value: '/packages' },
  { label: 'Plan My Event (/one-click-booking)', value: '/one-click-booking' },
];

export const FOCAL_OPTIONS = [
  { label: 'Center Balanced', value: 'center 40%' },
  { label: 'Upper Subject', value: 'center 25%' },
  { label: 'Right Subject', value: '75% 40%' },
  { label: 'Lower Subject', value: 'center 70%' },
];

const EMPTY_FORM: HeroSlideFormInput = {
  eyebrow: '',
  title_lead: '',
  title_accent: '',
  title_trail: '',
  subtitle: '',
  cta_href: '/shop',
  object_position: 'center 40%',
  display_order: 0,
  is_active: true,
};

export function useAdminHeroSlides() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminHeroSlide | null>(null);
  const [form, setForm] = useState<HeroSlideFormInput>(EMPTY_FORM);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const query = useQuery({
    queryKey: ['admin', 'hero-slides'],
    queryFn: () => adminService.listHeroSlides(),
  });

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const invalidate = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: ['admin', 'hero-slides'] });
    void queryClient.invalidateQueries({ queryKey: ['storefront', 'hero'] });
  }, [queryClient]);

  const closeForm = useCallback(() => {
    setIsFormOpen(false);
    setEditing(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setPreviewUrl(prev => {
      if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
      return null;
    });
  }, []);

  const pickFile = useCallback(
    (file: File | null) => {
      if (!file) return;
      if (!SERVICE_IMAGE_TYPES.includes(file.type)) {
        message.error(t('admin.heroSlideImageType', { name: file.name }));
        return;
      }
      if (isTooLarge(file)) {
        message.error(
          t('admin.heroSlideImageSize', {
            name: file.name,
            max: maxPickedMb(file),
          }),
        );
        return;
      }
      setSelectedFile(file);
      const nextUrl = URL.createObjectURL(file);
      setPreviewUrl(prev => {
        if (prev?.startsWith('blob:')) URL.revokeObjectURL(prev);
        return nextUrl;
      });
    },
    [t],
  );

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!editing) {
        if (!selectedFile) {
          throw new Error(t('admin.heroSlideImageRequired'));
        }
        return adminService.createHeroSlide(form, selectedFile);
      }

      await adminService.updateHeroSlide(editing.id, form);
      if (selectedFile) {
        return adminService.replaceHeroSlideImage(editing.id, selectedFile);
      }
      return editing;
    },
    onSuccess: () => {
      message.success(
        editing ? t('admin.heroSlideUpdated') : t('admin.heroSlideCreated'),
      );
      invalidate();
      closeForm();
    },
    onError: (err: Error) => {
      message.error(err.message);
    },
  });

  const toggleActive = useCallback(
    async (slide: AdminHeroSlide) => {
      setTogglingId(slide.id);
      try {
        await adminService.updateHeroSlide(slide.id, {
          is_active: !slide.is_active,
        });
        message.success(t('admin.heroSlideUpdated'));
        invalidate();
      } catch (err) {
        message.error(err instanceof Error ? err.message : t('common.error'));
      } finally {
        setTogglingId(null);
      }
    },
    [invalidate, t],
  );

  const removeSlide = useCallback(
    async (slideId: string) => {
      setDeletingId(slideId);
      try {
        await adminService.deleteHeroSlide(slideId);
        message.success(t('admin.heroSlideDeleted'));
        invalidate();
      } catch (err) {
        message.error(err instanceof Error ? err.message : t('common.error'));
      } finally {
        setDeletingId(null);
      }
    },
    [invalidate, t],
  );

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsFormOpen(true);
  };

  const openEdit = (slide: AdminHeroSlide) => {
    setEditing(slide);
    setForm({
      eyebrow: slide.eyebrow,
      title_lead: slide.title_lead,
      title_accent: slide.title_accent,
      title_trail: slide.title_trail,
      subtitle: slide.subtitle,
      cta_href: slide.cta_href,
      object_position: slide.object_position,
      display_order: slide.display_order,
      is_active: slide.is_active,
    });
    setSelectedFile(null);
    setPreviewUrl(slide.image_url);
    setIsFormOpen(true);
  };

  const setField = <K extends keyof HeroSlideFormInput>(
    key: K,
    value: HeroSlideFormInput[K],
  ) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  return {
    slides: query.data ?? [],
    isFetching: query.isFetching,
    error: query.error,
    refetch: () => void query.refetch(),
    isFormOpen,
    isEditing: Boolean(editing),
    form,
    setField,
    selectedFile,
    previewUrl,
    pickFile,
    openCreate,
    openEdit,
    closeForm,
    saveMutation,
    toggleActive,
    togglingId,
    removeSlide,
    deletingId,
  };
}
