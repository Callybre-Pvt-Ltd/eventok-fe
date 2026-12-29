import styled from 'styled-components';
import { fontSizes, media, radii } from '@/theme';

export const CountText = styled.span`
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const RowActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
`;

export const Thumb = styled.img`
  width: 6.5rem;
  height: 3.75rem;
  object-fit: cover;
  border-radius: ${radii.sm};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  display: block;
`;

export const UploadBox = styled.label`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 9.5rem;
  padding: 0.875rem;
  border: 1.5px dashed var(--color-border-strong);
  border-radius: ${radii.md};
  background: var(--color-surface-warm);
  color: var(--color-text-secondary);
  font-size: ${fontSizes.sm};
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: var(--color-primary);
    background: var(--color-primary-light);
  }
`;

export const PreviewImg = styled.img`
  width: 100%;
  max-height: 11rem;
  object-fit: cover;
  border-radius: ${radii.sm};
`;

export const HiddenFileInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
`;

export const TwoCol = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0.75rem;

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const SwitchRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.5rem 0;
`;

export const SwitchLabel = styled.span`
  font-size: ${fontSizes.sm};
  font-weight: 600;
  color: var(--color-text);
`;
