import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const FooterRoot = styled.footer`
  width: 100%;
  background: var(--footer-bg);
  color: var(--footer-text);
  border-top: 1px solid #e8e1d5;
  padding: 3rem 1rem 0;

  ${media.lg} {
    padding: 3.75rem clamp(1.25rem, 3vw, 2.5rem) 0;
  }
`;

export const Inner = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  gap: 2rem;
  grid-template-columns: minmax(0, 1fr);

  & > * {
    min-width: 0;
  }

  ${media.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  ${media.lg} {
    grid-template-columns: minmax(0, 1.55fr) repeat(5, minmax(0, 1fr));
    gap: 2rem;
  }
`;

export const BrandBlock = styled.div`
  display: grid;
  gap: 0.9rem;
  align-content: start;
`;

export const Tagline = styled.p`
  max-width: 18rem;
  font-size: 0.78rem;
  line-height: 1.55;
  font-weight: 500;
  color: #57534e;
`;

export const Socials = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const SocialButton = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.15rem;
  height: 2.15rem;
  border-radius: ${radii.full};
  background: #ffffff;
  color: #57534e;
  border: 1px solid #e8e1d5;
  transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: #ea580c;
    color: #ffffff;
    border-color: #ea580c;
    transform: translateY(-2px);
  }
`;

export const Column = styled.div`
  display: grid;
  gap: 0.625rem;
  align-content: start;
`;

export const ColumnTitle = styled.h3`
  font-family: ${fontFamily.body};
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #1c1917;
  margin-bottom: 0.25rem;
`;

export const ColumnLink = styled(Link)`
  font-size: 0.78rem;
  font-weight: 500;
  color: #57534e;
  text-decoration: none;
  transition: color 0.18s ease;

  &:hover {
    color: #ea580c;
  }
`;

export const FooterLink = ColumnLink;

export const CitySection = styled.div`
  max-width: 1400px;
  margin: 2.5rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid #e8e1d5;
`;

export const CitySectionEyebrow = styled.h4`
  font-family: ${fontFamily.body};
  font-size: 0.6875rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #57534e;
  margin-bottom: 1.125rem;
`;

export const CityColumns = styled.div`
  display: grid;
  gap: 1.5rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.sm} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const CityGroupTitle = styled.h5`
  font-size: 0.75rem;
  font-weight: 700;
  color: #1c1917;
  margin-bottom: 0.5rem;
`;

export const CityLinkList = styled.div`
  display: grid;
  gap: 0.35rem;
`;

export const CityLink = styled(Link)`
  font-size: 0.72rem;
  font-weight: 500;
  color: #57534e;
  text-decoration: none;

  &:hover {
    color: #ea580c;
  }
`;

export const BottomBar = styled.div`
  max-width: 1400px;
  margin: 2.25rem auto 0;
  padding: 1.25rem 0 1.5rem;
  border-top: 1px solid #e8e1d5;
  text-align: center;
  font-size: ${fontSizes.xs};
  color: #8c827a;
`;
