import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  media,
  pageWidth,
  palette,
  radii,
  spacing,
} from '@/theme';

export const Page = styled.div`
  display: grid;
  gap: ${spacing.sm};
  ${pageWidth}
  padding-block: 1rem 2rem;
  font-family: ${fontFamily.body};
`;

export const Title = styled.h1`
  margin: 0;
  color: ${palette.text};
  font-size: ${fontSizes.h3};
  font-weight: 700;
`;

export const Intro = styled.p`
  margin: 0 0 ${spacing.sm};
  color: ${palette.textSecondary};
  font-size: ${fontSizes.md};
`;

export const Layout = styled.div`
  display: grid;
  gap: 1rem;
  align-items: start;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 23rem;
  }
`;

export const Column = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
`;

export const Photo = styled.img`
  width: 100%;
  aspect-ratio: 3 / 1;
  border-radius: ${radii.lg};
  object-fit: cover;
`;

export const GuestCard = styled.section`
  display: grid;
  gap: ${spacing.lg};
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid ${palette.border};
  border-radius: ${radii.lg};
  background: ${palette.surface};
`;

export const Requirements = styled.ol`
  display: grid;
  gap: ${spacing.md};
  margin: 0;
  padding: 0;
  list-style: none;

  ${media.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

export const Requirement = styled.li`
  display: grid;
  gap: ${spacing.xs};
  align-content: start;
`;

export const RequirementTitle = styled.span`
  color: ${palette.text};
  font-size: ${fontSizes.md};
  font-weight: 600;
`;

export const RequirementText = styled.span`
  color: ${palette.textSecondary};
  font-size: ${fontSizes.sm};
`;

export const GuestActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};

  ${media.belowSm} {
    display: grid;

    .ant-btn {
      width: 100%;
    }
  }
`;
