import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export const Steps = styled.ol`
  display: grid;
  gap: 1.125rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Step = styled.li`
  display: flex;
  gap: 0.875rem;
`;

export const Icon = styled.span`
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  flex-shrink: 0;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
`;

export const StepTitle = styled.span`
  display: block;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  color: var(--color-text);
`;

export const Foot = styled.p`
  margin: 0;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
  font-size: ${fontSizes.caption};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;
