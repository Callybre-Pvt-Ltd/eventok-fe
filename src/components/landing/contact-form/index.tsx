import { Alert } from 'antd';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/theme';
import { useContactForm } from './helper';
import {
  Field,
  Form,
  Input,
  Label,
  Section,
  SectionHeader,
  SectionSubtitle,
  SuccessMsg,
  TextArea,
} from './styled';

export function ContactForm() {
  const { t } = useTranslation();
  const { palette } = useTheme();
  const { submitted, loading, error, onSubmit } = useContactForm();

  if (submitted) {
    return (
      <Section $palette={palette}>
        <SuccessMsg $palette={palette}>
          {t('storefront.contactSuccess')}
        </SuccessMsg>
      </Section>
    );
  }

  return (
    <Section $palette={palette}>
      <SectionHeader>
        <SectionSubtitle $palette={palette}>
          {t('storefront.contactSubtitle')}
        </SectionSubtitle>
      </SectionHeader>
      <Form
        onSubmit={e => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          onSubmit({
            name: fd.get('name') as string,
            email: fd.get('email') as string,
            message: fd.get('message') as string,
          });
        }}
      >
        <Field $palette={palette}>
          <Label $palette={palette}>{t('storefront.contactName')}</Label>
          <Input
            $palette={palette}
            name="name"
            maxLength={100}
            placeholder={t('storefront.contactName')}
            required
          />
        </Field>
        <Field $palette={palette}>
          <Label $palette={palette}>{t('storefront.contactEmail')}</Label>
          <Input
            $palette={palette}
            name="email"
            type="email"
            placeholder={t('storefront.contactEmail')}
            required
          />
        </Field>
        <Field $palette={palette}>
          <Label $palette={palette}>{t('storefront.contactMessage')}</Label>
          <TextArea
            $palette={palette}
            name="message"
            maxLength={2000}
            placeholder={t('storefront.contactMessage')}
            required
          />
        </Field>
        {error && <Alert type="error" showIcon title={error} />}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
        >
          {t('storefront.contactSend')}
        </Button>
      </Form>
    </Section>
  );
}
