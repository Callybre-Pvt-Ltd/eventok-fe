import styled from 'styled-components';
import { fontSizes, fontWeight, radii } from '@/theme';
import { brandColors, brandRgb } from '@/theme/brand';

export const PhotoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 12.5rem), 1fr));
  gap: 1rem;
`;

export const PhotoCard = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: ${radii.md};
  overflow: hidden;
  border: 1px solid ${brandColors.gray200};
  background: ${brandColors.white};

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);
  }
`;

export const PhotoTile = styled.div`
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  background: ${brandColors.ink900};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const PhotoMetaPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 0.6rem 0.65rem;
  border-top: 1px solid ${brandColors.gray100};

  [data-theme='dark'] & {
    border-top-color: var(--color-border);
  }
`;

export const PhotoMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.body};
  color: ${brandColors.chocolate};

  [data-theme='dark'] & {
    color: var(--color-text);
  }
`;

export const PhotoTag = styled.span<{ $cover?: boolean }>`
  position: absolute;
  top: 0.4rem;
  left: 0.4rem;
  padding: 0.15rem 0.5rem;
  border-radius: ${radii.full};
  background: ${({ $cover }) =>
    $cover ? brandColors.pink500 : `rgba(${brandRgb.ink}, 0.75)`};
  color: ${brandColors.white};
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.bold};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const PhotoControls = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.4rem 0.5rem;
  background: linear-gradient(to top, rgba(${brandRgb.ink}, 0.8), transparent);
  gap: 0.25rem;
`;

export const PhotoControlGroup = styled.div`
  display: flex;
  gap: 0.2rem;
`;

export const PhotoBtn = styled.button`
  background: ${brandColors.white};
  border: none;
  padding: 0.45rem;
  border-radius: ${radii.sm};
  cursor: pointer;
  color: ${brandColors.chocolate};
  display: inline-flex;
  align-items: center;
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.medium};

  &:hover {
    color: ${brandColors.pink500};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const DeletePhotoBtn = styled(PhotoBtn)`
  &:hover {
    color: ${brandColors.danger500};
  }
`;

export const UploadZone = styled.label`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 2.5rem 1.25rem;
  border: 1.5px dashed ${brandColors.sand};
  border-radius: ${radii.md};
  color: ${brandColors.pink500};
  font-size: ${fontSizes.sm};
  font-weight: ${fontWeight.medium};
  cursor: pointer;
  transition: border-color 0.18s ease, background 0.18s ease;
  background: ${brandColors.cream};

  &:hover {
    border-color: ${brandColors.pink500};
    background: ${brandColors.pink50};
  }

  [data-theme='dark'] & {
    background: var(--color-surface-elevated);
    border-color: var(--color-border);

    &:hover {
      background: var(--color-primary-light);
    }
  }

  input {
    display: none;
  }
`;

export const UploadHint = styled.span`
  font-size: ${fontSizes.xs};
  font-weight: ${fontWeight.regular};
  color: ${brandColors.gray400};
`;

export const PhotoSettingLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`;

export const ElementsSelect = styled.div`
  .ant-select {
    width: 100%;
  }
`;
