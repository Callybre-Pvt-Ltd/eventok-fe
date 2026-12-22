import styled from 'styled-components';
import { fontFamily, fontSizes, fontWeight, radii } from '@/theme';
import { brandColors } from '@/theme/brand';

export const ReviewPreviewWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: ${brandColors.cream};
  border-radius: ${radii.md};
  border: 1px solid ${brandColors.gray200};

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
  }
`;

export const ReviewCover = styled.div`
  width: 100%;
  max-height: 20rem;
  border-radius: ${radii.md};
  overflow: hidden;
  position: relative;

  img {
    width: 100%;
    height: 100%;
    max-height: 20rem;
    object-fit: cover;
  }
`;

export const ReviewGallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr));
  gap: 0.5rem;
`;

export const ReviewImg = styled.img`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: ${radii.sm};
  border: 1px solid ${brandColors.gray200};

  [data-theme='dark'] & {
    border-color: var(--color-border);
  }
`;

export const ReviewBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-bottom: 0.9rem;
  border-bottom: 1px solid ${brandColors.gray200};

  [data-theme='dark'] & {
    border-bottom-color: var(--color-border);
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const ReviewLabel = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${brandColors.gray600};

  [data-theme='dark'] & {
    color: var(--color-text-secondary);
  }
`;

export const ReviewValue = styled.span`
  font-size: ${fontSizes.md};
  font-weight: ${fontWeight.regular};
  color: var(--color-text);
  white-space: pre-line;
  line-height: 1.6;
`;

export const ReviewHeadline = styled.strong`
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.xl};
  font-weight: ${fontWeight.bold};
  letter-spacing: -0.01em;
`;

export const SuccessWrap = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 3.5rem 1rem;
  gap: 0.75rem;
`;

export const SuccessIcon = styled.div`
  width: 4rem;
  height: 4rem;
  border-radius: ${radii.full};
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${brandColors.success50};
  color: ${brandColors.success500};
  margin-bottom: 0.5rem;
`;
