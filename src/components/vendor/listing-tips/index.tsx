import { useTranslation } from 'react-i18next';
import { useListingTips } from './helper';
import { Heading, Section, Tip, Tips } from './styled';

/** Practical next steps under a vendor's lists, which are short at the start. */
export function ListingTips() {
  const { t } = useTranslation();
  const tips = useListingTips();

  return (
    <Section>
      <Heading>{t('vendor.tipsTitle')}</Heading>
      <Tips>
        {tips.map(({ key, icon: Icon, to, title, text }) => (
          <Tip key={key} to={to}>
            <Icon size={20} aria-hidden="true" />
            <strong>{title}</strong>
            <span>{text}</span>
          </Tip>
        ))}
      </Tips>
    </Section>
  );
}
