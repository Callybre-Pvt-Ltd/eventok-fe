import { Check, Gift, Link2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Section, SectionInner } from '@/components/storefront/shared/styled';
import { useReferEarn } from './helper';
import {
  ActionSplit,
  Chip,
  Chips,
  CodeCard,
  CodeRow,
  CodeValue,
  Copy,
  CopyButton,
  Helper,
  Input,
  Label,
  Panel,
  Pill,
  ReferButton,
  Text,
  Title,
} from './styled';

export function ReferEarn() {
  const { t } = useTranslation();
  const refer = useReferEarn();

  return (
    <Section style={{ paddingTop: '1rem', paddingBottom: '2.5rem' }}>
      <SectionInner>
        <Panel>
          <Copy>
            <Pill>{t('storefront.referEyebrow')}</Pill>
            <Title>
              Share EventOK &amp; <span>earn ₹100 rewards</span>
            </Title>
            <Text>{t('storefront.referCopy')}</Text>
            <Chips>
              <Chip $variant="orange">
                <Gift size={12} />
                {t('storefront.referChipReward')}
              </Chip>
              <Chip $variant="green">
                <Check size={12} />
                {t('storefront.referChipCondition')}
              </Chip>
            </Chips>
          </Copy>

          <CodeCard>
            <Label>{t('storefront.referYourCode')}</Label>
            <CodeRow>
              <CodeValue>{refer.code}</CodeValue>
              <CopyButton type="button" onClick={refer.copy}>
                {refer.copied
                  ? t('storefront.referCopied')
                  : t('storefront.referCopyCode')}
              </CopyButton>
            </CodeRow>
            <ActionSplit>
              <Input
                value={refer.enteredCode}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                  refer.setEnteredCode(event.target.value)
                }
                placeholder={t('storefront.referEnterCode')}
                aria-label={t('storefront.referEnterCode')}
              />
              <ReferButton type="button" onClick={refer.copy}>
                <Link2 size={14} />{' '}
                {refer.copied
                  ? t('storefront.referCopied')
                  : t('storefront.referNow')}
              </ReferButton>
            </ActionSplit>
            <Helper>{t('storefront.referHelper')}</Helper>
          </CodeCard>
        </Panel>
      </SectionInner>
    </Section>
  );
}
