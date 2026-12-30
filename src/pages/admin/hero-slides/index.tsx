import { Button, Input, InputNumber, Popconfirm, Select, Switch } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { ImagePlus, Pencil, Plus, Trash2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AdminDataTable } from '@/components/admin/data-table';
import { AdminPageHeader } from '@/components/admin/page-header';
import {
  AdminStatusBadge,
  AdminToolbar,
  AdminToolbarLeft,
  CellPrimary,
  CellSecondary,
} from '@/components/ui/admin-table';
import { Field, FieldLabel, FormModal } from '@/components/ui/form-modal';
import { ADMIN_PAGE_SIZE } from '@/constants/admin';
import type { AdminHeroSlide } from '@/services/adminService';
import {
  DESTINATION_OPTIONS,
  FOCAL_OPTIONS,
  useAdminHeroSlides,
} from './helper';
import {
  CountText,
  HiddenFileInput,
  PreviewImg,
  RowActions,
  SwitchLabel,
  SwitchRow,
  Thumb,
  TwoCol,
  UploadBox,
} from './styled';

export default function AdminHeroSlidesPage() {
  const { t } = useTranslation();
  const {
    slides,
    isFetching,
    error,
    refetch,
    isFormOpen,
    isEditing,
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
  } = useAdminHeroSlides();

  const columns: ColumnsType<AdminHeroSlide> = [
    {
      title: t('admin.heroSlideImage'),
      key: 'image',
      width: 120,
      render: (_, slide) => (
        <Thumb
          src={slide.image_url}
          alt={slide.title_lead || slide.eyebrow || t('admin.heroSlides')}
        />
      ),
    },
    {
      title: t('admin.heroSlideDetails'),
      key: 'details',
      render: (_, slide) => {
        const heading = [
          slide.title_lead,
          slide.title_accent,
          slide.title_trail,
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <div>
            <CellPrimary>
              {heading || slide.eyebrow || slide.cta_href}
            </CellPrimary>
            {slide.subtitle && <CellSecondary>{slide.subtitle}</CellSecondary>}
            <CellSecondary>{slide.cta_href}</CellSecondary>
          </div>
        );
      },
    },
    {
      title: t('admin.heroSlideOrder'),
      dataIndex: 'display_order',
      key: 'display_order',
      width: 110,
    },
    {
      title: t('admin.status'),
      key: 'status',
      width: 120,
      render: (_, slide) => {
        const status = slide.is_active ? 'active' : 'inactive';
        return (
          <AdminStatusBadge
            status={status}
            label={t(`admin.statuses.${status}`)}
          />
        );
      },
    },
    {
      title: t('admin.actions'),
      key: 'actions',
      align: 'right',
      render: (_, slide) => (
        <RowActions>
          <Button
            size="small"
            icon={<Pencil size={14} />}
            onClick={() => openEdit(slide)}
          >
            {t('admin.edit')}
          </Button>
          <Button
            size="small"
            loading={togglingId === slide.id}
            onClick={() => void toggleActive(slide)}
          >
            {slide.is_active
              ? t('admin.categoryDeactivate')
              : t('admin.categoryActivate')}
          </Button>
          <Popconfirm
            title={t('admin.heroSlideDeleteTitle')}
            description={t('admin.heroSlideDeletePrompt')}
            okText={t('admin.heroSlideDeleteConfirm')}
            cancelText={t('admin.cancel')}
            onConfirm={() => void removeSlide(slide.id)}
          >
            <Button
              size="small"
              danger
              icon={<Trash2 size={14} />}
              loading={deletingId === slide.id}
              aria-label={t('admin.heroSlideDeleteConfirm')}
            />
          </Popconfirm>
        </RowActions>
      ),
    },
  ];

  return (
    <>
      <AdminPageHeader
        eyebrow={t('admin.navCatalogue')}
        title={t('admin.heroSlides')}
        lead={t('admin.heroSlidesLead')}
        extra={
          <Button type="primary" icon={<Plus size={16} />} onClick={openCreate}>
            {t('admin.addHeroSlide')}
          </Button>
        }
      />

      <AdminToolbar>
        <AdminToolbarLeft>
          <CountText>
            {t('admin.heroSlideCount', { shown: slides.length })}
          </CountText>
        </AdminToolbarLeft>
      </AdminToolbar>

      <AdminDataTable
        rows={slides}
        columns={columns}
        isFetching={isFetching}
        error={error}
        refetch={refetch}
        emptyText={t('admin.heroSlideEmpty')}
        pagination={{ pageSize: ADMIN_PAGE_SIZE, showSizeChanger: false }}
      />

      <FormModal
        open={isFormOpen}
        onClose={closeForm}
        icon={ImagePlus}
        title={isEditing ? t('admin.editHeroSlide') : t('admin.addHeroSlide')}
        width={560}
        primaryLabel={isEditing ? t('admin.save') : t('admin.addHeroSlide')}
        primaryLoading={saveMutation.isPending}
        primaryDisabled={!isEditing && !selectedFile}
        onPrimary={() => saveMutation.mutate()}
        secondaryLabel={t('admin.cancel')}
      >
        <Field>
          <FieldLabel>{t('admin.heroSlideImage')}</FieldLabel>
          <UploadBox>
            {previewUrl ? (
              <PreviewImg src={previewUrl} alt="" />
            ) : (
              <>
                <ImagePlus size={22} aria-hidden="true" />
                <span>{t('admin.heroSlideUploadPrompt')}</span>
              </>
            )}
            <HiddenFileInput
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={e => pickFile(e.target.files?.[0] ?? null)}
            />
          </UploadBox>
        </Field>

        <TwoCol>
          <Field>
            <FieldLabel>{t('admin.heroSlideEyebrow')}</FieldLabel>
            <Input
              value={form.eyebrow}
              onChange={e => setField('eyebrow', e.target.value)}
              placeholder={t('admin.heroSlideEyebrowPlaceholder')}
              maxLength={120}
            />
          </Field>
          <Field>
            <FieldLabel>{t('admin.heroSlideDestination')}</FieldLabel>
            <Select
              value={form.cta_href}
              onChange={val => setField('cta_href', val)}
              options={DESTINATION_OPTIONS}
            />
          </Field>
        </TwoCol>

        <TwoCol>
          <Field>
            <FieldLabel>{t('admin.heroSlideTitleLead')}</FieldLabel>
            <Input
              value={form.title_lead}
              onChange={e => setField('title_lead', e.target.value)}
              placeholder={t('admin.heroSlideTitleLeadPlaceholder')}
              maxLength={120}
            />
          </Field>
          <Field>
            <FieldLabel>{t('admin.heroSlideTitleAccent')}</FieldLabel>
            <Input
              value={form.title_accent}
              onChange={e => setField('title_accent', e.target.value)}
              placeholder={t('admin.heroSlideTitleAccentPlaceholder')}
              maxLength={120}
            />
          </Field>
        </TwoCol>

        <TwoCol>
          <Field>
            <FieldLabel>{t('admin.heroSlideTitleTrail')}</FieldLabel>
            <Input
              value={form.title_trail}
              onChange={e => setField('title_trail', e.target.value)}
              placeholder={t('admin.heroSlideTitleTrailPlaceholder')}
              maxLength={120}
            />
          </Field>
          <Field>
            <FieldLabel>{t('admin.heroSlideFocalPoint')}</FieldLabel>
            <Select
              value={form.object_position}
              onChange={val => setField('object_position', val)}
              options={FOCAL_OPTIONS}
            />
          </Field>
        </TwoCol>

        <Field>
          <FieldLabel>{t('admin.heroSlideSubtitle')}</FieldLabel>
          <Input
            value={form.subtitle}
            onChange={e => setField('subtitle', e.target.value)}
            placeholder={t('admin.heroSlideSubtitlePlaceholder')}
            maxLength={400}
          />
        </Field>

        <TwoCol>
          <Field>
            <FieldLabel>{t('admin.heroSlideOrder')}</FieldLabel>
            <InputNumber
              min={0}
              max={10000}
              value={form.display_order}
              onChange={val => setField('display_order', Number(val ?? 0))}
            />
          </Field>
          <SwitchRow>
            <SwitchLabel>{t('admin.heroSlideActive')}</SwitchLabel>
            <Switch
              checked={form.is_active}
              onChange={checked => setField('is_active', checked)}
            />
          </SwitchRow>
        </TwoCol>
      </FormModal>
    </>
  );
}
