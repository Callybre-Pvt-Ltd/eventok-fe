import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, media, textButton } from '@/theme';

export const HeadTitleGroup = styled.div`
  min-width: 0;
`;

export const HeadTitle = styled.h2`
  font-family: ${fontFamily.display};
  font-size: clamp(1.375rem, 2.5vw, 1.75rem);
  font-weight: 800;
  line-height: 1.2;
  color: #1c1917;
`;

export const HeadActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
`;

export const ExploreTextLink = styled(Link)`
  ${textButton}
`;

export const Rail = styled.div`
  display: flex;
  align-items: stretch;
  gap: 0.75rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding: 0.25rem 0.125rem 0.75rem;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    scroll-snap-align: start;
    flex: 0 0 auto;
  }
`;

export const CardSlot = styled.div`
  width: clamp(10rem, 44vw, 16.5rem);
  display: flex;

  & > * {
    width: 100%;
  }

  ${media.md} {
    width: 17.5rem;
  }

  ${media.lg} {
    width: 18rem;
  }
`;
