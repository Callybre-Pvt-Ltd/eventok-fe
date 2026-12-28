import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useGuide } from './helper';
import {
  Answer,
  Checks,
  Column,
  Columns,
  Heading,
  Intro,
  Question,
  Questions,
  Wrap,
} from './styled';

interface GuideArticleProps {
  /** Key of the text in shared/guides.js. */
  name: string;
  children?: ReactNode;
}

/** What to settle before booking, and the questions people ask first. */
export function GuideArticle({ name, children }: GuideArticleProps) {
  const { t } = useTranslation();
  const guide = useGuide(name);

  if (!guide) return null;

  return (
    <Wrap>
      {children}
      <Intro>{guide.intro}</Intro>
      <Columns>
        <Column>
          <Heading>{t('storefront.guideChecks')}</Heading>
          <Checks>
            {guide.checks.map(check => (
              <li key={check}>
                <Check size={18} aria-hidden="true" />
                {check}
              </li>
            ))}
          </Checks>
        </Column>
        <Column>
          <Heading>{t('storefront.guideQuestions')}</Heading>
          <Questions>
            {guide.faqs.map(({ question, answer }) => (
              <div key={question}>
                <Question>{question}</Question>
                <Answer>{answer}</Answer>
              </div>
            ))}
          </Questions>
        </Column>
      </Columns>
    </Wrap>
  );
}
