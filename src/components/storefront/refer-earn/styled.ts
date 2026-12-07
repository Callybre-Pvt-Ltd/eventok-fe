import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const Panel = styled.div`
  display: grid;
  gap: 2rem;
  align-items: center;
  padding: 2rem 1.25rem;
  border-radius: 20px;
  border: 1px solid #fce7f3;
  background: linear-gradient(135deg, #fdf2f8 0%, #eef2ff 55%, #fce7f3 100%);
  color: #111827;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 30px -10px rgba(99, 102, 241, 0.14);

  & > * {
    min-width: 0;
  }

  ${media.md} {
    padding: 2.5rem 2.25rem;
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
    padding: 2.75rem 3.25rem;
  }
`;

export const SparklesWrap = styled.div`
  display: none;
`;

export const Copy = styled.div`
  display: grid;
  gap: 0.75rem;
  justify-items: start;
  position: relative;
  z-index: 2;
`;

export const Pill = styled.span`
  padding: 0.25rem 0.75rem;
  border-radius: ${radii.full};
  background: #ffffff;
  color: #6366f1;
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border: 1px solid #e0e7ff;
`;

export const Title = styled.h2`
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  color: #111827;

  span {
    color: #4f46e5;
  }
`;

export const Text = styled.p`
  font-size: ${fontSizes.sm};
  font-weight: 500;
  color: #4b5563;
  line-height: 1.55;
  max-width: 34rem;
`;

export const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 0.25rem;
`;

export const Chip = styled.span<{ $variant?: 'indigo' | 'rose' }>`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.75rem;
  border-radius: ${radii.full};
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ $variant }) =>
    $variant === 'rose' ? '#fdf2f8' : '#eef2ff'};
  color: ${({ $variant }) => ($variant === 'rose' ? '#be185d' : '#4338ca')};
  border: 1px solid
    ${({ $variant }) => ($variant === 'rose' ? '#fbcfe8' : '#c7d2fe')};
`;

export const CodeCard = styled.div`
  display: grid;
  gap: 0.75rem;
  padding: 1.25rem;
  border-radius: 16px;
  position: relative;
  z-index: 2;
  background: #ffffff;
  color: #111827;
  border: 1px solid #eef2ff;
  box-shadow: 0 12px 32px -8px rgba(79, 70, 229, 0.14);
`;

export const Label = styled.span`
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #6b7280;
`;

export const CodeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const CodeValue = styled.span`
  flex: 1 1 auto;
  min-width: 0;
  padding: 0.6rem 0.85rem;
  border-radius: 10px;
  border: 1.5px dashed #a5b4fc;
  background: #eef2ff;
  color: #4338ca;
  font-size: ${fontSizes.sm};
  font-weight: 800;
  font-family: monospace;
  letter-spacing: 0.05em;
  text-align: center;
`;

export const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.6rem 1rem;
  border: none;
  border-radius: 10px;
  background: #e11d62;
  color: #ffffff;
  font-size: 0.8125rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s ease, transform 0.15s ease;

  &:hover {
    background: #be185d;
    transform: translateY(-1px);
  }
`;

export const ActionSplit = styled.div`
  display: grid;
  gap: 0.65rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Input = styled.input`
  width: 100%;
  min-width: 0;
  padding: 0.675rem 0.875rem;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  color: #111827;
  font-family: ${fontFamily.body};
  font-size: ${fontSizes.sm};
  font-weight: 600;
  outline: none;

  &:focus {
    border-color: #6366f1;
  }
`;

export const ReferButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  padding: 0.675rem 1.15rem;
  border: none;
  border-radius: 10px;
  background: linear-gradient(90deg, #6366f1 0%, #4f46e5 100%);
  color: #ffffff;
  font-size: ${fontSizes.sm};
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 6px 18px -4px rgba(79, 70, 229, 0.38);
  transition: filter 0.18s ease, transform 0.15s ease;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
`;

export const Helper = styled.p`
  margin: 0;
  text-align: center;
  font-size: 0.6875rem;
  color: #6b7280;
`;
