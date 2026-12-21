import styled from 'styled-components';
import { Button, Modal, Radio } from 'antd';
import { media, radii } from '@/theme';

export const StyledAddressModal = styled(Modal)`
  max-width: calc(100vw - 1.5rem);

  .ant-modal-header {
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--color-border-light);
    margin-bottom: 1.25rem;
  }

  .ant-modal-footer {
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px solid var(--color-border-light);
  }
`;

export const FormTwoColumn = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.875rem;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
  }
`;

export const TypeRadioGroup = styled(Radio.Group)`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  .ant-radio-button-wrapper {
    border-radius: ${radii.full} !important;
    border: 1px solid var(--color-border) !important;
    padding-inline: 1rem;
    height: 38px;
    line-height: 36px;
    font-weight: 600;
  }

  .ant-radio-button-wrapper::before {
    display: none !important;
  }

  .ant-radio-button-wrapper-checked {
    border-color: var(--color-primary) !important;
    background: var(--color-primary-light) !important;
    color: var(--color-primary) !important;
  }
`;

export const FooterRow = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 0.75rem;

  ${media.belowSm} {
    flex-direction: column-reverse;
    align-items: stretch;
  }
`;

export const FooterBtn = styled(Button)`
  min-height: 42px;
  padding-inline: 1.375rem;
  border-radius: ${radii.md};
  font-weight: 700;
`;
