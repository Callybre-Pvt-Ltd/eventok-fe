import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { brandColors, brandRgb } from '@/theme/brand';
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
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.white};

  ${media.belowSm} {
    padding: 0.875rem;
  }

  [data-theme='dark'] & {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    box-shadow: 0 4px 20px var(--color-shadow);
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

export const Field = styled.label`
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const Input = styled.input`
  width: 100%;
  min-width: 0;
  max-width: 100%;
  padding: 0.75rem 1rem;
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.tan};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${brandColors.chocolate};
  outline: none;

  &:focus {
    border-color: ${brandColors.pink500};
    box-shadow: 0 0 0 3px rgba(${brandRgb.pink}, 0.2);
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
    color: var(--color-text);

    &::placeholder {
      color: var(--color-text-muted);
    }

    &:focus {
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.2);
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
  border: 1px solid ${brandColors.tan};
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${brandColors.chocolate};
  outline: none;
  resize: vertical;

  &:focus {
    border-color: ${brandColors.pink500};
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
    color: var(--color-text);

    &::placeholder {
      color: var(--color-text-muted);
    }

    &:focus {
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.2);
    }
  }
`;

export const TermsRow = styled.label`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  min-height: 44px;
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: ${brandColors.gray600};
  cursor: pointer;
  user-select: none;

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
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
  padding: 4rem 1.5rem;
  border-radius: ${radii.xl};
  border: 1px solid ${brandColors.tan};
  background: ${brandColors.pink50};

  [data-theme='dark'] & {
    background: var(--color-surface);
    border: 1px solid var(--color-border);
  }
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
  background: ${brandColors.white};
  border: 1px dashed ${brandColors.pink500};
  color: ${brandColors.pink500};
  font-size: ${fontSizes.sm};
  font-weight: 800;
  letter-spacing: 0.08em;

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-primary);
    color: var(--color-primary);
  }
`;

export const SuccessLink = styled(Link)`
  padding: 0.625rem 1.5rem;
  border-radius: ${radii.full};
  background: ${brandColors.pink500};
  color: ${brandColors.white};
  font-size: ${fontSizes.sm};
  font-weight: 700;
  text-decoration: none;
`;

export const ConfirmList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.25rem 0;
`;

export const ConfirmRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  font-size: ${fontSizes.sm};
  color: ${brandColors.gray600};

  > span:last-child {
    text-align: right;
    color: ${brandColors.chocolate};
    font-weight: 600;
  }

  [data-theme='dark'] & {
    color: var(--color-text-secondary);

    > span:last-child {
      color: var(--color-text);
    }
  }
`;

export const ConfirmTotal = styled.span`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const LineSummaryGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid var(--color-border);
`;

export const IncludedInlineNote = styled.div`
  font-size: 0.73rem;
  color: #15803d;
  padding-left: 0.5rem;
  line-height: 1.45;

  [data-theme='dark'] & {
    color: #4ade80;
  }
`;

export const ScopeInlineNote = styled.div`
  font-size: 0.73rem;
  color: var(--color-text-secondary);
  padding-left: 0.5rem;
`;

export const ColorInlineNote = styled.div`
  font-size: 0.75rem;
  color: var(--color-primary);
  padding-left: 0.5rem;
`;
