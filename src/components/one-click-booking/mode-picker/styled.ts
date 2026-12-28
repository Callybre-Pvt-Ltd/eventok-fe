import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const Grid = styled.div`
  display: grid;
  gap: 0.75rem;
  margin-bottom: 1.75rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
`;

export const Mode = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 0.875rem;
  width: 100%;
  padding: 1rem;
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  border-radius: ${radii.lg};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  color: var(--color-text);
  font-family: ${fontFamily.body};
  text-align: left;
  cursor: pointer;
  transition: border-color 0.15s ease;

  > span {
    flex: 1;
    min-width: 0;
  }

  svg {
    flex-shrink: 0;
    color: var(--color-primary);
  }

  &:hover {
    border-color: var(--color-primary);
  }
`;

export const ModeTitle = styled.span`
  display: block;
  font-size: ${fontSizes.md};
  font-weight: 700;
`;

export const ModeText = styled.span`
  display: block;
  margin-top: 0.125rem;
  font-size: ${fontSizes.sm};
  line-height: 1.5;
  color: var(--color-text-secondary);
`;

export const ModeExample = styled(ModeText)`
  margin-top: 0.375rem;
  font-size: ${fontSizes.caption};
`;
