import {
  Camera,
  Globe,
  MessageCircle,
  PlayCircle,
  ThumbsUp,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/global/brand-logo';
import { fontSizes } from '@/theme';
import { ROUTES } from '@/constants/routes';
import { useStoreFooter } from './helper';
import {
  BottomBar,
  BrandBlock,
  CityColumns,
  CityGroupTitle,
  CityLink,
  CityLinkList,
  CitySection,
  CitySectionEyebrow,
  Column,
  ColumnLink,
  ColumnTitle,
  FooterRoot,
  Inner,
  SocialButton,
  Socials,
  Tagline,
} from './styled';

const socials = [
  { key: 'instagram', Icon: Camera },
  { key: 'facebook', Icon: ThumbsUp },
  { key: 'youtube', Icon: PlayCircle },
  { key: 'linkedin', Icon: Globe },
  { key: 'whatsapp', Icon: MessageCircle },
];

export function StoreFooter() {
  const { t } = useTranslation();
  const { columns, cityDirectory, year } = useStoreFooter();

  return (
    <FooterRoot>
      <Inner>
        <BrandBlock>
          <BrandLogo
            size={30}
            fontSize={fontSizes.lg}
            color="#FFFFFF"
            accentColor="#F43F5E"
            to={ROUTES.HOME}
          />
          <Tagline>{t('storefront.footerTagline')}</Tagline>
          <Socials>
            {socials.map(({ key, Icon }) => (
              <SocialButton key={key} href="#" aria-label={key}>
                <Icon size={15} />
              </SocialButton>
            ))}
          </Socials>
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

      <CitySection>
        <CitySectionEyebrow>
          Popular celebration &amp; wedding services by city
        </CitySectionEyebrow>
        <CityColumns>
          {cityDirectory.map(group => (
            <div key={group.city}>
              <CityGroupTitle>{group.city}</CityGroupTitle>
              <CityLinkList>
                {group.links.map(item => (
                  <CityLink key={item.label} to={item.to}>
                    {item.label}
                  </CityLink>
                ))}
              </CityLinkList>
            </div>
          ))}
        </CityColumns>
      </CitySection>

      <BottomBar>{t('storefront.footerRights', { year })}</BottomBar>
    </FooterRoot>
  );
}
