import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from '@/components/global/brand-logo';
import { ROUTES } from '@/constants/routes';
import { useAuthShell } from './helper';
import {
  Shell,
  BgLayer,
  Blob,
  Grid,
  BenefitsPanel,
  BenefitsLogoWrap,
  BenefitItem,
  SocialProof,
  Quote,
  QuoteAuthor,
  CardWrap,
  CardLogoWrap,
  GlassCard,
} from './styled';
import styled from 'styled-components';
import { brandColors } from '@/theme/brand';
import { fontFamily } from '@/theme';

const Eyebrow = styled.p`
  margin: 0 0 0.75rem;
  display: inline-flex;
  padding: 0.35rem 0.75rem;
  border-radius: 9999px;
  background: ${brandColors.pink100};
  color: ${brandColors.pink600};
  font-family: ${fontFamily.body};
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

interface AuthShellProps {
  children: React.ReactNode;
  eyebrow?: string;
  asideTitle?: string;
  asideSubtitle?: string;
}

export function AuthShell({
  children,
  eyebrow,
  asideTitle,
  asideSubtitle,
}: AuthShellProps) {
  const { t } = useTranslation();
  const { palette, benefits } = useAuthShell();

  return (
    <Shell $palette={palette}>
      <BgLayer $palette={palette} />
      <Blob
        $palette={palette}
        as={motion.div}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Blob
        $palette={palette}
        $secondary
        as={motion.div}
        animate={{ x: [0, -24, 0], y: [0, 24, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Grid>
        <BenefitsPanel
          as={motion.div}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55 }}
        >
          <BenefitsLogoWrap>
            <BrandLogo size={32} fontSize="1.35rem" to={ROUTES.HOME} />
          </BenefitsLogoWrap>
          <Eyebrow>{eyebrow ?? t('auth.loginTitle')}</Eyebrow>
          <h2>{asideTitle ?? `${t('auth.login')} — ${t('common.appName')}`}</h2>
          <p>{asideSubtitle ?? t('auth.loginSubtitle')}</p>
          <ul>
            {benefits.map(b => (
              <BenefitItem key={b} $palette={palette}>
                <Check size={16} />
                {t(b)}
              </BenefitItem>
            ))}
          </ul>
          <SocialProof $palette={palette}>
            {t('marketplace.authSocialProof')}
          </SocialProof>
          <Quote $palette={palette}>
            &ldquo;{t('marketplace.authTestimonial')}&rdquo;
          </Quote>
          <QuoteAuthor $palette={palette}>
            {t('marketplace.authTestimonialAuthor')}
          </QuoteAuthor>
        </BenefitsPanel>

        <CardWrap
          as={motion.div}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <GlassCard $palette={palette}>
            <CardLogoWrap>
              <BrandLogo size={32} fontSize="1.35rem" to={ROUTES.HOME} />
            </CardLogoWrap>
            {children}
          </GlassCard>
        </CardWrap>
      </Grid>
    </Shell>
  );
}
