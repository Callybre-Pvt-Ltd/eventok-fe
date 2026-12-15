import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, media, radii } from '@/theme';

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
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.84rem;
  font-weight: 700;
  color: #ea580c;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s ease, gap 0.15s ease;

  &:hover {
    color: #c2410c;
    gap: 0.5rem;
  }
`;

export const Rail = styled.div`
  display: flex;
  align-items: stretch;
  gap: 1rem;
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
  width: clamp(14.5rem, 74vw, 16.5rem);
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

export const ExploreMoreCard = styled(Link)`
  width: clamp(14.5rem, 74vw, 16.5rem);
  min-height: 17.5rem;
  align-self: stretch;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem 1.25rem;
  text-align: center;
  text-decoration: none;
  border-radius: 16px;
  border: 1.5px dashed #fdba74;
  background: linear-gradient(180deg, #fffdf9 0%, #fff7ed 100%);
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;

  ${media.md} {
    width: 17.5rem;
  }

  ${media.lg} {
    width: 18rem;
  }

  &:hover {
    border-color: #ea580c;
    box-shadow: 0 8px 24px -6px rgba(234, 88, 12, 0.15);
    transform: translateY(-2px);
  }
`;

export const ExploreCircle = styled.span`
  width: 3rem;
  height: 3rem;
  border-radius: ${radii.full};
  background: #ffedd5;
  color: #ea580c;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.18s ease, color 0.18s ease, transform 0.18s ease;

  ${ExploreMoreCard}:hover & {
    background: #ea580c;
    color: #ffffff;
    transform: translateX(2px);
  }
`;

export const ExploreCardTitle = styled.span`
  font-family: ${fontFamily.display};
  font-size: 1rem;
  font-weight: 800;
  color: #1c1917;
`;

export const ExploreCardSub = styled.span`
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.45;
  color: #57534e;
  max-width: 12.5rem;
`;

export const ExploreCardPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.25rem;
  padding: 0.475rem 1.125rem;
  border-radius: ${radii.full};
  background: #ea580c;
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 700;
`;

export const BottomCtaRow = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
`;

export const BottomOutlineLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.5rem;
  border-radius: ${radii.full};
  border: 1px solid #ea580c;
  background: #ffffff;
  color: #c2410c;
  font-size: 0.84rem;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.18s ease, border-color 0.18s ease,
    transform 0.15s ease;

  &:hover {
    background: #fff7ed;
    border-color: #c2410c;
    color: #c2410c;
    transform: translateY(-1px);
  }
`;
