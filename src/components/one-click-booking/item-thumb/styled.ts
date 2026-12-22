import styled from 'styled-components';
import { fontSizes, radii } from '@/theme';

export const Thumb = styled.img`
  width: 2.75rem;
  height: 2.75rem;
  flex-shrink: 0;
  border-radius: ${radii.sm};
  object-fit: cover;
  background: var(--color-bg-alt);
`;

export const Initials = styled.span`
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  flex-shrink: 0;
  border-radius: ${radii.sm};
  background: var(--color-primary-light);
  font-size: ${fontSizes.xs};
  font-weight: 700;
  color: var(--color-primary-dark);
`;
