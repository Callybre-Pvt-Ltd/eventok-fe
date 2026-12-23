import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export const Photo = styled.img<{ $sample: boolean }>`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  opacity: ${({ $sample }) => ($sample ? 0.72 : 1)};
  transition: transform 0.35s ease;
`;

export const SampleLabel = styled.span`
  position: absolute;
  left: 0.5rem;
  bottom: 0.5rem;
  padding: 0.15rem 0.5rem;
  border-radius: ${radii.full};
  background: var(--color-glass);
  color: var(--color-text-secondary);
  font-size: ${fontSizes.xs};
  font-weight: 600;
`;
