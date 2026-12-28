import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export * from '@/components/ui/portal-primitives/styled';

export const ProfileWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 920px;
  width: 100%;
`;

export const ProfileHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--color-border);
`;

export const ProfileTitle = styled.h1`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3vw, 1.85rem);
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.02em;
`;

export const ProfileSub = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
`;

export const ProfileSection = styled.section`
  min-width: 0;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: ${radii.lg};
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);

  ${media.belowSm} {
    padding: 1rem;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.75rem;
`;

export const SectionTitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--color-primary);
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--color-text);
`;

export const FormRow = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
    gap: 1rem;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const InputLabel = styled.label`
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: var(--color-text-secondary);
`;

export const IdentityPill = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1rem;
  background: var(--color-bg-alt);
  border: 1px solid var(--color-border);
  border-radius: ${radii.sm};
  font-size: ${fontSizes.sm};
  color: var(--color-text);
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const VerifiedBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: #16a34a;
  font-size: 0.8rem;
  font-weight: 600;
`;

export const SaveWrap = styled.div`
  margin-top: 0.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;

  .ant-btn {
    min-height: 44px;
    padding-inline: 1.5rem;
    font-weight: 700;

    ${media.belowSm} {
      width: 100%;
    }
  }
`;

export const QuickActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  .ant-btn {
    min-height: 42px;
    padding-inline: 1.25rem;
    font-weight: 600;

    ${media.belowSm} {
      flex: 1 1 100%;
    }
  }
`;

export const AddressGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 1rem;

  ${media.belowSm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const EmptyAddressesCard = styled.div`
  padding: 1.5rem;
  border-radius: ${radii.md};
  border: 1px dashed var(--color-border);
  background: var(--color-bg-alt);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
`;

export const PhoneEditCard = styled.div`
  padding: 1.15rem;
  border-radius: ${radii.md};
  border: 1px solid var(--color-border);
  background: var(--color-bg-alt);
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
`;

export const PhoneStatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const MutedCopy = styled.p`
  margin: 0;
  font-size: ${fontSizes.sm};
  color: var(--color-text-secondary);
  line-height: 1.5;
`;

export const SmallNote = styled.p`
  margin: 0;
  font-size: ${fontSizes.xs};
  color: var(--color-text-muted);
  line-height: 1.5;
`;
