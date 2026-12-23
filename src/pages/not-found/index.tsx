import { Button } from 'antd';
import { StoreLayout } from '@/components/storefront/store-layout';
import { SuggestedServices } from '@/components/storefront/suggested-services';
import { useNotFoundPage } from './helper';
import { Ideas, Text, Title, Wrap } from './styled';

export default function NotFoundPage() {
  const { t, browseServices } = useNotFoundPage();
  return (
    <StoreLayout>
      <Wrap>
        <Title>{t('seo.notFoundTitle')}</Title>
        <Text>{t('seo.notFoundText')}</Text>
        <Button type="primary" size="large" onClick={browseServices}>
          {t('seo.notFoundAction')}
        </Button>
      </Wrap>
      <Ideas>
        <SuggestedServices />
      </Ideas>
    </StoreLayout>
  );
}
