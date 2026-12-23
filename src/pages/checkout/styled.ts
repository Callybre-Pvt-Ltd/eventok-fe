import { Link } from 'react-router-dom';
import styled from 'styled-components';
import {
  cardSurface,
  fontFamily,
  fontSizes,
  media,
  primaryButton,
} from '@/theme';
import { brandColors } from '@/theme/brand';

export const Page = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding: 1.25rem clamp(1rem, 2.5vw, 2rem) 4rem;
`;

export const Title = styled.h1`
  margin: 0 0 1.25rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.4rem, 2.5vw, 1.9rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.25rem;
  grid-template-columns: minmax(0, 1fr);

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 22rem;
    align-items: start;
    gap: 1.5rem;
  }
`;

export const Form = styled.form`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
  min-width: 0;
`;

export const FormCard = styled.section`
  ${cardSurface}
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.125rem;
  min-width: 0;
  padding: 1.25rem;
`;

export const StepHead = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

export const StepNumber = styled.span`
  display: grid;
  place-items: center;
  width: 1.625rem;
  height: 1.625rem;
  border-radius: 50%;
  background: var(--color-primary-subtle);
  font-size: ${fontSizes.caption};
  font-weight: 700;
  color: var(--color-primary-dark);
`;

export const StepTitle = styled.h2`
  margin: 0;
  font-size: ${fontSizes.md};
  font-weight: 700;
  color: var(--color-text);
`;

export const Row = styled.div`
  display: grid;
  gap: 1.125rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
`;

export const TermsRow = styled.div`
  display: grid;
  gap: 0.375rem;
`;

export const TermsError = styled.span`
  font-size: ${fontSizes.caption};
  color: ${brandColors.danger700};
`;

export const EmptyLink = styled(Link)`
  ${primaryButton}
`;
