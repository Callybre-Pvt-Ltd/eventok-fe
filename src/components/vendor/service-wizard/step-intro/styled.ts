import styled from 'styled-components';
import { fontFamily, fontSizes, fontWeight } from '@/theme';
import { brandColors } from '@/theme/brand';

export const StepIntro = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding-bottom: 1.25rem;
  border-bottom: 1px solid ${brandColors.gray200};

  [data-theme='dark'] & {
    border-bottom-color: var(--color-border);
  }
`;

export const StepHeading = styled.h2`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.h4};
  font-weight: ${fontWeight.bold};
  line-height: 1.2;
  letter-spacing: -0.015em;
  color: var(--color-text);
`;

export const StepLead = styled.p`
  margin: 0;
  max-width: 42rem;
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.regular};
  line-height: 1.65;
  color: var(--color-text-secondary);
`;

export const FieldHint = styled.p`
  margin: 0.3rem 0 0;
  font-size: ${fontSizes.xs};
  line-height: 1.5;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;
