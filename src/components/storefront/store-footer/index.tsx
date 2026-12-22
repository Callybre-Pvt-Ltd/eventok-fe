import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/global/brand-logo';
import { fontSizes } from '@/theme';
import { ROUTES } from '@/constants/routes';
import { useStoreFooter } from './helper';
import {
  BottomBar,
  BrandBlock,
  Column,
  ColumnLink,
  ColumnTitle,
  FooterRoot,
  Inner,
  Tagline,
} from './styled';

export function StoreFooter() {
  const { t } = useTranslation();
  const { columns, year } = useStoreFooter();

  return (
    <FooterRoot>
      <Inner>
        <BrandBlock>
          <BrandLogo
            size={30}
            fontSize={fontSizes.lg}
            accentColor="#ea580c"
            to={ROUTES.HOME}
          />
          <Tagline>{t('storefront.footerTagline')}</Tagline>
        </BrandBlock>

        {columns.map(column => (
          <Column key={column.titleKey}>
            <ColumnTitle>{t(column.titleKey)}</ColumnTitle>
            {column.links.map(link => (
              <ColumnLink key={`${column.titleKey}-${link.label}`} to={link.to}>
                {link.label}
              </ColumnLink>
            ))}
          </Column>
        ))}
      </Inner>

      <BottomBar>{t('storefront.footerRights', { year })}</BottomBar>
    </FooterRoot>
  );
}
