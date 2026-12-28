import { Button, Upload } from 'antd';
import { CheckCircle2, FileUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import {
  APPLICATION_DOCUMENTS,
  REQUIRED_DOCUMENTS,
} from '@/constants/vendorApplication';
import type { ApplicationDocumentsState } from './helper';
import { Copy, Hint, List, Name, Received, Row, Tag } from './styled';

interface ApplicationDocumentsProps {
  documents: ApplicationDocumentsState;
  showErrors?: boolean;
}

export function ApplicationDocuments({
  documents,
  showErrors = false,
}: ApplicationDocumentsProps) {
  const { t } = useTranslation();

  return (
    <List>
      {APPLICATION_DOCUMENTS.map(kind => {
        const received = documents.storedKinds.has(kind);
        const invalid = showErrors && documents.missing.includes(kind);
        return (
          <Row key={kind} $invalid={invalid}>
            <Copy>
              <Name>
                {t(`onboarding.doc_${kind}`)}
                <Tag>
                  {REQUIRED_DOCUMENTS.includes(kind)
                    ? t('onboarding.required')
                    : t('onboarding.optional')}
                </Tag>
              </Name>
              <Hint>{t(`onboarding.docHint_${kind}`)}</Hint>
              {received && (
                <Received>
                  <CheckCircle2 size={14} aria-hidden />
                  {t('onboarding.received')}
                </Received>
              )}
            </Copy>
            <Upload {...documents.uploadProps(kind)}>
              <Button icon={<FileUp size={16} />}>
                {received ? t('onboarding.replace') : t('onboarding.choose')}
              </Button>
            </Upload>
          </Row>
        );
      })}
    </List>
  );
}
