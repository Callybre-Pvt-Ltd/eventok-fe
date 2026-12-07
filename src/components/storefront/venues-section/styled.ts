import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const BannerWrap = styled.div`
  position: relative;
  overflow: hidden;
  display: grid;
  gap: 1.25rem;
  align-items: center;
  padding: 1.5rem 1.25rem;
  border-radius: 18px;
  background: linear-gradient(95deg, #2d1422 0%, #441930 58%, #22101b 100%);
  border: 1px solid rgba(244, 114, 182, 0.22);
  box-shadow: 0 8px 24px -8px rgba(15, 23, 42, 0.2);

  ${media.md} {
    grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.75fr);
    padding: 1.75rem 2.25rem;
  }
`;

export const BannerCopy = styled.div`
  position: relative;
  z-index: 2;
  min-width: 0;
`;

export const BannerEyebrow = styled.span`
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  color: #e5e7eb;
`;

export const BannerTitle = styled.h2`
  margin-top: 0.25rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.25rem, 2.3vw, 1.65rem);
  font-weight: 800;
  line-height: 1.25;
  color: #ffffff;

  span {
    color: #f472b6;
  }
`;

export const BannerCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.875rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  transition: opacity 0.2s ease, transform 0.2s ease;

  &:hover {
    opacity: 0.92;
    transform: translateX(2px);
    color: #fbcfe8;
  }
`;

export const BannerCtaIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: ${radii.full};
  background: #ffffff;
  color: #2d1422;
`;

export const BannerMediaWrap = styled.div`
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

export const BannerVisual = styled.img`
  width: 100%;
  max-width: 18rem;
  height: 7.5rem;
  object-fit: cover;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);

  ${media.belowMd} {
    max-width: 100%;
    height: 9rem;
  }
`;

export const ListHead = styled.div`
  margin-top: 2rem;
  margin-bottom: 1.25rem;
`;

export const VenueGrid = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(1, minmax(0, 1fr));

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const VenueCard = styled.article`
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    border-color: #e11d62;
    transform: translateY(-2px);
  }
`;

export const VenueImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
`;

export const VenueBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1rem;
  flex: 1 1 auto;
`;

export const VenueName = styled.h3`
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: #111827;
  line-height: 1.35;
`;

export const VenueMeta = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: ${fontSizes.xs};
  font-weight: 500;
  color: #4b5563;
`;

export const VenueTag = styled.span`
  display: inline-block;
  align-self: flex-start;
  padding: 0.2rem 0.6rem;
  border-radius: ${radii.full};
  background: #fdf2f8;
  color: #be185d;
  font-size: 0.7rem;
  font-weight: 700;
`;

export const VenueFoot = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: auto;
  padding-top: 0.5rem;
`;

export const VenuePrice = styled.span`
  font-size: ${fontSizes.md};
  font-weight: 800;
  color: #e11d62;
`;

export const VenueUnit = styled.span`
  font-size: ${fontSizes.xs};
  color: #6b7280;
  margin-left: 0.2rem;
`;

export const VenueButton = styled.a`
  padding: 0.42rem 0.9rem;
  border-radius: ${radii.full};
  background: #e11d62;
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    background: #be185d;
    color: #ffffff;
  }
`;
