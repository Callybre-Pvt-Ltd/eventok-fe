import styled, { keyframes } from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Page = styled.div`
  animation: ${fadeUp} 0.35s ease-out both;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const HeaderSection = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

export const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const HeaderTitle = styled.h1`
  margin: 0;
  font-family: ${fontFamily.body};
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const HeaderSubtitle = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
  max-width: 32rem;
  line-height: 1.5;
`;

export const HeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const FilterBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  padding-bottom: 0.5rem;

  ${media.belowMd} {
    flex-direction: column;
    align-items: stretch;
    gap: 0.75rem;
  }
`;

export const FilterLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 1;
  min-width: 260px;

  ${media.belowMd} {
    min-width: 0;
    width: 100%;
    flex-wrap: wrap;

    .ant-input-affix-wrapper {
      max-width: 100% !important;
      width: 100%;
      min-height: 42px;
      font-size: ${fontSizes.md};
    }
  }
`;

export const StatusPillGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: var(--color-bg-alt);
  padding: 0.25rem;
  border-radius: ${radii.sm};
  max-width: 100%;
  overflow-x: auto;
`;

export const StatusFilterBtn = styled.button<{ $active: boolean }>`
  background: ${({ $active }) =>
    $active ? 'var(--color-surface)' : 'transparent'};
  color: ${({ $active }) =>
    $active ? 'var(--color-text)' : 'var(--color-text-secondary)'};
  box-shadow: ${({ $active }) =>
    $active ? '0 1px 3px var(--color-shadow-subtle)' : 'none'};
  border: none;
  padding: 0.35rem 0.75rem;
  border-radius: ${radii.sm};
  font-size: ${fontSizes.xs};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;

  &:hover {
    color: var(--color-text);
  }

  ${media.belowMd} {
    padding: 0.3rem 0.5rem;
    font-size: ${fontSizes.xs};
  }
`;

export const CountText = styled.span`
  font-size: ${fontSizes.xs};
  color: var(--color-text-secondary);
  font-weight: 500;
`;

export const SearchWrap = styled.div`
  flex: 1 1 260px;
  max-width: 24rem;

  ${media.belowMd} {
    max-width: none;
    width: 100%;
  }
`;
