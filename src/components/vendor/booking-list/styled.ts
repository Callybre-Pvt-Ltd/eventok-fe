import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const DesktopTableWrap = styled.div`
  ${media.belowMd} {
    display: none;
  }

  .ant-table-row {
    cursor: pointer;
  }
`;

export const MobileBookingList = styled.div`
  display: none;

  ${media.belowMd} {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
  }
`;

export const MobileBookingCard = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: ${radii.md};
  box-shadow: 0 1px 3px var(--color-shadow-subtle);
  cursor: pointer;
`;

export const MobileCardHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

export const CardTitle = styled.div`
  font-family: ${fontFamily.body};
  font-weight: 700;
  font-size: ${fontSizes.md};
  color: var(--color-text);
  margin-top: 0.2rem;
`;

export const CellStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
`;

export const StrongText = styled.strong`
  color: var(--color-text);
  font-weight: 700;
`;

export const MetaRow = styled.div`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  line-height: 1.45;
  overflow-wrap: anywhere;
`;

export const TagsGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  align-items: center;
`;

export const MobileCardActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);

  .ant-btn {
    min-height: 40px;
    flex: 1 1 auto;
  }
`;

export const ContactLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  white-space: nowrap;
  font-weight: 600;
  color: var(--color-primary);
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

export const RefButton = styled.div`
  .ant-btn {
    height: auto;
    padding: 0;
    font-size: ${fontSizes.sm};
    font-weight: 600;
  }
`;
