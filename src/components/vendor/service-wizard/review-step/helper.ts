import type { ServicePhotos } from '@/hooks/vendor/use-service-photos';
import type { ServiceWizard } from '@/hooks/vendor/use-service-wizard';
import { cancelWindowLine } from '@/utils/vendor-services';

export function describeReview(wizard: ServiceWizard, gallery: ServicePhotos) {
  const { t, values } = wizard;
  const { photos } = gallery;
  const included = values.includedItems.map(item =>
    ['✓', item.name, item.quantity && `(${item.quantity})`]
      .filter(Boolean)
      .join(' '),
  );
  const policy = [
    values.cancelWindow && cancelWindowLine(values.cancelWindow),
    ...values.extraTerms,
  ].filter(Boolean);

  return {
    cover: photos[0]?.image_url,
    morePhotos: photos.slice(1),
    needsPhotos: !gallery.isLoading && !gallery.isError && photos.length === 0,
    rows: [
      {
        key: 'category',
        label: t('vendor.wizard_category'),
        value: wizard.categories.find(c => c.id === values.categoryId)?.name,
      },
      {
        key: 'description',
        label: t('vendor.wizard_description'),
        value: values.description.trim(),
      },
      {
        key: 'included',
        label: t('vendor.wizard_includedTitle'),
        value: included.join('\n'),
      },
      {
        key: 'goodToKnow',
        label: t('vendor.wizard_goodToKnow'),
        value: values.goodToKnow.join('\n'),
      },
      {
        key: 'cancellation',
        label: t('vendor.wizard_cancellation'),
        value: policy.join('\n'),
      },
    ].map(row => ({ ...row, value: row.value || t('vendor.wizard_notAdded') })),
  };
}
