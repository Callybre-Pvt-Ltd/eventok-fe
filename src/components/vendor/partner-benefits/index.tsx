import { useTranslation } from 'react-i18next';
import { usePartnerBenefits } from './helper';
import { Benefit, Benefits, Card, Heading, IconWrap } from './styled';

/** What a vendor can do on EventOK once approved. */
export function PartnerBenefits() {
  const { t } = useTranslation();
  const benefits = usePartnerBenefits();

  return (
    <Card>
      <Heading>{t('onboarding.benefitsTitle')}</Heading>
      <Benefits>
        {benefits.map(({ key, icon: Icon, title, text }) => (
          <Benefit key={key}>
            <IconWrap>
              <Icon size={18} aria-hidden="true" />
            </IconWrap>
            <div>
              <strong>{title}</strong>
              <p>{text}</p>
            </div>
          </Benefit>
        ))}
      </Benefits>
    </Card>
  );
}
