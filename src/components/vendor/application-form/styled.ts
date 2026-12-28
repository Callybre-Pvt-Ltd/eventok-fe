import styled from 'styled-components';
import {
  fontFamily,
  fontSizes,
  media,
  palette,
  radii,
  shadows,
  spacing,
} from '@/theme';

export const Card = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid ${palette.border};
  border-radius: ${radii.lg};
  background: ${palette.surface};
  box-shadow: ${shadows.sm};
  font-family: ${fontFamily.body};

  ${media.belowSm} {
    .ant-steps-item-title {
      font-size: ${fontSizes.xs};
      white-space: nowrap;
      word-break: normal;
    }
  }
`;

export const PanelTitle = styled.h2`
  margin: 0;
  color: ${palette.text};
  font-size: ${fontSizes.xl};
  font-weight: 700;
`;

export const PanelIntro = styled.p`
  margin: ${spacing.xs} 0 ${spacing.lg};
  color: ${palette.textSecondary};
  font-size: ${fontSizes.sm};
`;

export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  column-gap: ${spacing.md};

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ant-input-number {
    width: 100%;
  }
`;

export const WideField = styled.div`
  ${media.md} {
    grid-column: 1 / -1;
  }
`;

export const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  ${media.belowSm} {
    .ant-btn {
      flex: 1;
    }
  }
`;
