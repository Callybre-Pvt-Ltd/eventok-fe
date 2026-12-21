import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { brandColors } from '@/theme/brand';
import { fontFamily, fontSizes, media, radii, shadows } from '@/theme';

export const Page = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0.875rem 0.75rem 3rem;

  ${media.sm} {
    padding: 1.25rem 1rem 3rem;
  }

  ${media.lg} {
    padding: 1.5rem clamp(1.25rem, 2vw, 2rem) 3rem;
  }
`;

export const Title = styled.h1`
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: ${brandColors.chocolate};
  margin-bottom: 1.25rem;

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr);

  & > * {
    min-width: 0;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.7fr) minmax(0, 1fr);
    gap: 2rem;
  }
`;

export const Form = styled.form`
  display: grid;
  gap: 1.25rem;
  align-content: start;
  min-width: 0;
`;

export const Card = styled.section`
  display: grid;
  gap: 0.875rem;
  min-width: 0;
  padding: 1.25rem;
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.04), 0 2px 8px -2px rgb(0 0 0 / 0.05);

  ${media.belowSm} {
    padding: 0.95rem;
  }
`;

export const CardTitle = styled.h2`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const Row = styled.div`
  display: grid;
  gap: 0.875rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Field = styled.label<{ $invalid?: boolean }>`
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: ${({ $invalid }) =>
    $invalid ? brandColors.danger500 : brandColors.gray600};

  .ant-picker {
    width: 100%;
    border-color: ${({ $invalid }) =>
      $invalid ? brandColors.danger500 : 'var(--color-border)'} !important;
  }

  [data-theme='dark'] & {
    color: ${({ $invalid }) =>
      $invalid ? brandColors.danger500 : 'var(--color-text-secondary)'};
  }
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 0.75rem 1rem;
  border-radius: ${radii.md};
  border: 1px solid
    ${({ $invalid }) =>
      $invalid ? brandColors.danger500 : 'var(--color-border)'};
  background: var(--color-surface);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
  outline: none;

  &:focus {
    border-color: ${({ $invalid }) =>
      $invalid ? brandColors.danger500 : 'var(--color-primary)'};
    box-shadow: ${({ $invalid }) =>
      $invalid
        ? '0 0 0 3px rgba(239, 68, 68, 0.16)'
        : '0 0 0 3px rgba(234, 88, 12, 0.16)'};
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);

    &::placeholder {
      color: var(--color-text-muted);
    }
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-width: 0;
  max-width: 100%;
  min-height: 5.5rem;
  padding: 0.75rem 1rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
  outline: none;
  resize: vertical;

  &:focus {
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.16);
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);

    &::placeholder {
      color: var(--color-text-muted);
    }
  }
`;

export const TermsRow = styled.label<{ $invalid?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 44px;
  padding: ${({ $invalid }) => ($invalid ? '0.5rem 0.75rem' : '0')};
  border-radius: ${radii.md};
  border: ${({ $invalid }) =>
    $invalid ? `1px solid ${brandColors.danger500}` : '1px solid transparent'};
  background: ${({ $invalid }) =>
    $invalid ? 'rgba(239, 68, 68, 0.06)' : 'transparent'};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${({ $invalid }) =>
    $invalid ? brandColors.danger500 : brandColors.gray600};
  cursor: pointer;
  user-select: none;

  [data-theme='dark'] & {
    color: ${({ $invalid }) =>
      $invalid ? brandColors.danger500 : 'var(--color-text-secondary)'};
  }
`;

export const Checkbox = styled.input`
  width: 1.2rem;
  height: 1.2rem;
  min-width: 1.2rem;
  min-height: 1.2rem;
  accent-color: var(--color-primary);
  cursor: pointer;
`;

export const ErrorText = styled.p`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: ${brandColors.danger500};
`;

export const Summary = styled.aside`
  display: grid;
  gap: 0.75rem;
  align-self: start;
  padding: 1.25rem;
  border-radius: ${radii.lg};
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.white};
  box-shadow: ${shadows.md};

  ${media.lg} {
    position: sticky;
    top: 5.5rem;
  }

  [data-theme='dark'] & {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: 0 8px 30px var(--color-shadow-strong);
  }
`;

export const SummaryLine = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const SummaryStrong = styled(SummaryLine)`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const PayButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  min-height: 48px;
  padding: 0.875rem 1.5rem;
  border: none;
  border-radius: ${radii.full};
  background: var(--color-primary);
  color: #ffffff;
  font-size: ${fontSizes.md};
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 14px var(--button-primary-shadow);
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const PrivacyNote = styled.p`
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1.6;
  color: ${brandColors.gray400};

  [data-theme='dark'] & {
    color: var(--color-text-muted);
  }
`;

export const Success = styled.div`
  display: grid;
  gap: 1rem;
  justify-items: center;
  text-align: center;
  padding: 3.5rem 1.5rem;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05),
    0 12px 24px -4px rgb(0 0 0 / 0.08);
`;

export const SuccessTitle = styled.h1`
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const SuccessText = styled.p`
  max-width: 34rem;
  font-size: ${fontSizes.sm};
  font-weight: 500;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const BookingId = styled.span`
  padding: 0.5rem 1.125rem;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  border: 1px dashed var(--color-primary);
  color: var(--color-primary);
  font-size: ${fontSizes.sm};
  font-weight: 800;
  letter-spacing: 0.08em;
`;

export const SuccessLink = styled(Link)`
  padding: 0.7rem 1.5rem;
  border-radius: ${radii.full};
  background: var(--color-primary);
  color: ${brandColors.white};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  text-decoration: none;
  transition: background 0.16s ease-out;

  &:hover {
    background: var(--color-primary-hover);
    color: ${brandColors.white};
  }
`;

export const ConfirmList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding-top: 0.35rem;
`;

export const ConfirmSectionLabel = styled.div`
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const ConfirmItemsStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const ConfirmItemCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem 0.9rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
`;

export const ConfirmItemHead = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

export const ConfirmItemTitle = styled.div`
  font-size: ${fontSizes.sm};
  font-weight: 700;
  line-height: 1.35;
  color: var(--color-text);
  min-width: 0;
`;

export const ConfirmItemPrice = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 800;
  color: var(--color-text);
  white-space: nowrap;
  flex-shrink: 0;
`;

export const ConfirmColorPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  align-self: flex-start;
  padding: 0.15rem 0.55rem;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 0.72rem;
  font-weight: 700;
`;

export const ConfirmMetaCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 0.85rem 0.95rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
`;

export const ConfirmMetaRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.82rem;
  line-height: 1.4;
  color: var(--color-text);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: var(--color-primary);
  }
`;

export const ConfirmMetaMuted = styled.span`
  color: var(--color-text-secondary);
  font-weight: 500;
`;

export const ConfirmTotalsCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.9rem 1rem;
  border-radius: ${radii.md};
  border: 1px solid rgba(234, 88, 12, 0.28);
  background: var(--color-bg-tint);
`;

export const ConfirmRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);

  > span:last-child {
    text-align: right;
    color: var(--color-text);
    font-weight: 700;
  }
`;

export const ConfirmTotal = styled.span`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: var(--color-primary) !important;
`;

export const ConfirmActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.65rem;
  padding-top: 0.25rem;

  ${media.belowSm} {
    flex-direction: column-reverse;
    button {
      width: 100%;
    }
  }
`;

export const ConfirmBackBtn = styled.button`
  padding: 0.6rem 1.25rem;
  min-height: 42px;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

export const ConfirmSubmitBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.6rem 1.4rem;
  min-height: 42px;
  border: none;
  border-radius: ${radii.md};
  background: var(--color-primary);
  color: #ffffff;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;
  transition: background 0.16s ease-out, transform 0.12s ease-out;

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const SummaryTrustNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 0.6rem 0.75rem;
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
  font-size: 0.75rem;
  line-height: 1.45;
  color: var(--color-text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #16a34a;
  }
`;

export const LineSummaryGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.65rem 0.75rem;
  border-radius: ${radii.md};
  background: var(--color-bg-alt);
`;

export const IncludedInlineNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.35rem;
  font-size: 0.74rem;
  color: #15803d;
  line-height: 1.45;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }

  [data-theme='dark'] & {
    color: #4ade80;
  }
`;

export const ScopeInlineNote = styled.div`
  font-size: 0.74rem;
  color: var(--color-text-secondary);
`;

export const ColorInlineNote = styled.div`
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--color-primary);
`;

export const FieldErrorMsg = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: ${brandColors.danger500};
  line-height: 1.35;
`;

export const RequiredMark = styled.span`
  color: ${brandColors.danger500};
  margin-left: 0.15rem;
`;

export const SelectedAddressPill = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.65rem 0.8rem;
  border-radius: ${radii.md};
  border: 1px solid rgba(234, 88, 12, 0.35);
  background: var(--color-primary-light);
  font-size: ${fontSizes.xs};
  line-height: 1.45;
  color: var(--color-text);

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: var(--color-primary);
  }
`;

export const ErrorBoxList = styled.div`
  display: grid;
  gap: 0.25rem;
  padding: 0.7rem 0.85rem;
  border-radius: ${radii.md};
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: #fef2f2;
  color: #b91c1c;
  font-size: ${fontSizes.xs};
  font-weight: 600;
  line-height: 1.4;
`;
