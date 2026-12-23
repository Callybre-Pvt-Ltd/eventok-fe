import styled from 'styled-components';
import { fontFamily, fontSizes, media, palette, radii, spacing } from '@/theme';

export const Page = styled.div`
  display: grid;
  gap: ${spacing.sm};
  max-width: 820px;
  margin: 0 auto;
  padding: ${spacing.lg} ${spacing.md} ${spacing.xxl};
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
