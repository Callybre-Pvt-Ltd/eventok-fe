import styled from 'styled-components';
import { fontFamily, fontSizes, media, radii } from '@/theme';

export const PageShell = styled.div`
  min-height: 70vh;
  background: var(--color-bg);
  color: var(--color-text);
  padding-bottom: 5.5rem;
`;

export const HeroBand = styled.section`
  border-bottom: 1px solid var(--color-border);
  background: linear-gradient(
    180deg,
    var(--color-bg-tint) 0%,
    var(--color-surface) 100%
  );
  padding: 1.5rem 1rem 1.75rem;

  ${media.md} {
    padding: 2.25rem 2rem 2rem;
  }
`;

export const Container = styled.div`
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
`;

export const ContentWrap = styled(Container)`
  padding: 1.5rem 1rem 0;

  ${media.md} {
    padding: 2rem 2rem 0;
  }
`;

export const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.3rem 0.75rem;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
`;

export const HeroTitle = styled.h1`
  margin: 0.75rem 0 0.4rem;
  font-family: ${fontFamily.display};
  font-size: clamp(1.5rem, 3.2vw, 2.25rem);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-text);
`;

export const HeroLead = styled.p`
  margin: 0;
  max-width: 72ch;
  font-size: ${fontSizes.sm};
  line-height: 1.55;
  color: var(--color-text-secondary);
`;

export const StepBar = styled.ol`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.5rem;
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;

  ${media.md} {
    gap: 1rem;
  }
`;

export const StepBtn = styled.button<{
  $active: boolean;
  $done: boolean;
}>`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.25rem;
  width: 100%;
  padding: 0.75rem;
  text-align: left;
  border-radius: ${radii.lg};
  border: 1px solid
    ${({ $active, $done }) =>
      $active
        ? 'var(--color-primary)'
        : $done
        ? 'var(--color-border-hover)'
        : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  cursor: ${({ disabled }) => (disabled ? 'default' : 'pointer')};
  opacity: ${({ disabled }) => (disabled ? 0.65 : 1)};
  transition: all 0.18s ease-out;

  ${media.md} {
    padding: 0.85rem 1.1rem;
    flex-direction: row;
    align-items: center;
    gap: 0.75rem;
  }
`;

export const StepIndex = styled.span<{ $active: boolean; $done: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: ${radii.full};
  font-size: 0.75rem;
  font-weight: 800;
  background: ${({ $active, $done }) =>
    $active || $done ? 'var(--color-primary)' : 'var(--color-bg-alt)'};
  color: ${({ $active, $done }) =>
    $active || $done ? '#FFFFFF' : 'var(--color-text-secondary)'};
`;

export const StepTextWrap = styled.div`
  min-width: 0;
`;

export const StepName = styled.div`
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  ${media.md} {
    font-size: 0.875rem;
  }
`;

export const StepHint = styled.div`
  display: none;
  font-size: 0.75rem;
  color: var(--color-text-secondary);

  ${media.md} {
    display: block;
  }
`;

export const ModeGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.75rem;
  margin-bottom: 1.5rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
  }
`;

export const ModeCard = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  width: 100%;
  padding: 1rem 1.25rem;
  text-align: left;
  border-radius: ${radii.xl};
  border: 2px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  box-shadow: ${({ $active }) =>
    $active
      ? '0 4px 14px -2px rgba(234, 88, 12, 0.16)'
      : '0 1px 2px 0 rgb(0 0 0 / 0.04)'};
  cursor: pointer;
  transition: all 0.18s ease-out;

  &:hover {
    border-color: var(--color-primary);
  }
`;

export const ModeIconBox = styled.div<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  border-radius: ${radii.lg};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-bg-alt)'};
  color: ${({ $active }) => ($active ? '#FFFFFF' : 'var(--color-primary)')};
`;

export const ModeTitle = styled.div`
  font-family: ${fontFamily.display};
  font-size: 1rem;
  font-weight: 800;
  color: var(--color-text);
  margin-bottom: 0.2rem;
`;

export const ModeDesc = styled.div`
  font-size: 0.8125rem;
  line-height: 1.45;
  color: var(--color-text-secondary);
`;

export const FilterStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  padding: 0.875rem 1rem;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
`;

export const PillGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
`;

export const FilterPill = styled.button<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.85rem;
  border-radius: ${radii.full};
  border: 1px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-bg-alt)'};
  color: ${({ $active }) => ($active ? '#FFFFFF' : 'var(--color-text)')};
  font-size: 0.8125rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.16s ease-out;

  &:hover {
    border-color: var(--color-primary);
  }
`;

export const TrackScroller = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.35rem;
  margin-bottom: 1.25rem;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const TrackButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.55rem 0.95rem;
  border-radius: ${radii.lg};
  border: 1.5px solid
    ${({ $active }) =>
      $active ? 'var(--color-primary)' : 'var(--color-border)'};
  background: ${({ $active }) =>
    $active ? 'var(--color-primary-light)' : 'var(--color-surface)'};
  color: ${({ $active }) =>
    $active ? 'var(--color-primary)' : 'var(--color-text)'};
  font-size: 0.8125rem;
  font-weight: 700;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.16s ease-out;

  &:hover {
    border-color: var(--color-primary);
  }
`;

export const CountBadge = styled.span<{ $filled?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 0.35rem;
  border-radius: ${radii.full};
  font-size: 0.7rem;
  font-weight: 800;
  background: ${({ $filled }) => ($filled ? '#16A34A' : 'var(--color-bg-alt)')};
  color: ${({ $filled }) =>
    $filled ? '#FFFFFF' : 'var(--color-text-secondary)'};
`;

export const SmartGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  ${media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const SmartCard = styled.article`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  overflow: hidden;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.04), 0 2px 8px -2px rgb(0 0 0 / 0.06);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    border-color: var(--color-primary);
    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05),
      0 12px 24px -4px rgb(0 0 0 / 0.08);
  }
`;

export const SmartCardHead = styled.div`
  padding: 1.25rem 1.25rem 0.9rem;
  border-bottom: 1px solid var(--color-border);
`;

export const SmartTopRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
`;

export const TierBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: ${radii.full};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 0.72rem;
  font-weight: 700;
`;

export const GuestsTag = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-text-secondary);
`;

export const SmartTitle = styled.h2`
  margin: 0 0 0.25rem;
  font-family: ${fontFamily.display};
  font-size: 1.15rem;
  font-weight: 800;
  line-height: 1.25;
  color: var(--color-text);
`;

export const SmartDesc = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.5;
  color: var(--color-text-secondary);
`;

export const SmartServicesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1rem 1.25rem;
`;

export const SmartServiceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.5rem 0.65rem;
  border-radius: ${radii.lg};
  background: var(--color-bg-alt);
`;

export const MiniThumb = styled.img`
  width: 44px;
  height: 44px;
  border-radius: ${radii.md};
  object-fit: cover;
  flex-shrink: 0;
  background: var(--color-surface);
`;

export const MiniThumbFallback = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: ${radii.md};
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 800;
  font-size: 0.75rem;
  flex-shrink: 0;
`;

export const SmartServiceInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const SmartServiceTitle = styled.div`
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const SmartServiceSlot = styled.div`
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--color-text-secondary);
`;

export const SmartServicePrice = styled.div`
  font-size: 0.84rem;
  font-weight: 800;
  color: var(--color-text);
  flex-shrink: 0;
`;

export const SmartFoot = styled.div`
  padding: 1rem 1.25rem 1.25rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-bg-tint);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

export const PriceSummaryRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

export const TotalValue = styled.div`
  font-family: ${fontFamily.display};
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--color-text);
`;

export const SubNote = styled.div`
  font-size: 0.75rem;
  color: var(--color-text-secondary);
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`;

export const PrimaryActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  flex: 1;
  min-width: 11rem;
  padding: 0.65rem 1.3rem;
  border: none;
  border-radius: ${radii.lg};
  background: var(--color-primary);
  color: #ffffff;
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.14s ease-out, background 0.16s ease-out;

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;

export const SecondaryActionBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.65rem 1.25rem;
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  color: var(--color-text);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.16s ease-out, transform 0.14s ease-out;

  &:hover:not(:disabled) {
    border-color: var(--color-primary);
    color: var(--color-primary);
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }
`;

export const TwoColLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  align-items: start;

  ${media.lg} {
    grid-template-columns: minmax(0, 1fr) 360px;
  }
`;

export const ServicesCatalogGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const ServicePickCard = styled.div<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  border-radius: ${radii.xl};
  border: 1.5px solid
    ${({ $selected }) =>
      $selected ? 'var(--color-primary)' : 'var(--color-border)'};
  background: var(--color-surface);
  overflow: hidden;
  box-shadow: ${({ $selected }) =>
    $selected
      ? '0 4px 12px -2px rgba(234, 88, 12, 0.14)'
      : '0 1px 2px 0 rgb(0 0 0 / 0.04)'};
`;

export const ServiceCardMedia = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  background: var(--color-bg-alt);
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const CategoryFloatPill = styled.span`
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  padding: 0.25rem 0.6rem;
  border-radius: ${radii.full};
  background: rgba(17, 24, 39, 0.78);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
  backdrop-filter: blur(4px);
`;

export const SelectedFloatPill = styled.span`
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.6rem;
  border-radius: ${radii.full};
  background: #16a34a;
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 700;
`;

export const ServiceCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  flex: 1;
`;

export const ServiceCardTitle = styled.h3`
  margin: 0;
  font-family: ${fontFamily.display};
  font-size: 0.95rem;
  font-weight: 800;
  line-height: 1.3;
  color: var(--color-text);
`;

export const ServiceCardDesc = styled.p`
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.45;
  color: var(--color-text-secondary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const InclusionsMini = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

export const InclusionChip = styled.span`
  padding: 0.2rem 0.5rem;
  border-radius: ${radii.sm};
  background: var(--color-bg-alt);
  color: var(--color-text-secondary);
  font-size: 0.7rem;
  font-weight: 600;
`;

export const PersonalizeBox = styled.div`
  margin-top: 0.35rem;
  padding: 0.75rem;
  border-radius: ${radii.lg};
  border: 1px dashed var(--color-border);
  background: var(--color-bg-tint);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export const SidebarCard = styled.aside`
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 1.25rem;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.04), 0 2px 8px -2px rgb(0 0 0 / 0.06);

  ${media.lg} {
    position: sticky;
    top: 5.5rem;
  }
`;

export const PanelCard = styled.div`
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 1.25rem;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.04), 0 2px 8px -2px rgb(0 0 0 / 0.06);

  ${media.md} {
    padding: 1.5rem;
  }
`;

export const CardHeading = styled.h2`
  margin: 0 0 0.35rem;
  font-family: ${fontFamily.display};
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-text);
`;

export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.9rem;

  ${media.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const FieldBlock = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--color-text);
`;

export const TextInput = styled.input`
  width: 100%;
  padding: 0.6rem 0.8rem;
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.875rem;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
  }
`;

export const NotesArea = styled.textarea`
  width: 100%;
  min-height: 88px;
  padding: 0.65rem 0.8rem;
  border-radius: ${radii.lg};
  border: 1px solid var(--color-border);
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.875rem;
  font-family: inherit;
  resize: vertical;
  outline: none;

  &:focus {
    border-color: var(--color-primary);
  }
`;

export const StatusBanner = styled.div<{
  $tone: 'positive' | 'warning' | 'danger';
}>`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border-radius: ${radii.xl};
  margin-bottom: 1.25rem;
  border: 1px solid
    ${({ $tone }) =>
      $tone === 'positive'
        ? '#86EFAC'
        : $tone === 'danger'
        ? '#FCA5A5'
        : '#FCD34D'};
  background: ${({ $tone }) =>
    $tone === 'positive'
      ? 'rgba(22, 163, 74, 0.08)'
      : $tone === 'danger'
      ? 'rgba(220, 38, 38, 0.08)'
      : 'rgba(234, 88, 12, 0.08)'};
  color: var(--color-text);
`;

export const AvailabilityBadge = styled.span<{
  $status: 'AVAILABLE' | 'ON_REQUEST' | 'UNAVAILABLE';
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: ${radii.full};
  font-size: 0.72rem;
  font-weight: 700;
  background: ${({ $status }) =>
    $status === 'AVAILABLE'
      ? 'rgba(22, 163, 74, 0.14)'
      : $status === 'UNAVAILABLE'
      ? 'rgba(220, 38, 38, 0.14)'
      : 'rgba(234, 88, 12, 0.14)'};
  color: ${({ $status }) =>
    $status === 'AVAILABLE'
      ? '#15803D'
      : $status === 'UNAVAILABLE'
      ? '#B91C1C'
      : '#C2410C'};

  [data-theme='dark'] & {
    color: ${({ $status }) =>
      $status === 'AVAILABLE'
        ? '#4ADE80'
        : $status === 'UNAVAILABLE'
        ? '#F87171'
        : '#FDBA74'};
  }
`;

export const MobileContinueBar = styled.div`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
  box-shadow: 0 -6px 20px -4px rgb(0 0 0 / 0.12);

  ${media.lg} {
    display: none;
  }
`;

export const BudgetProgressTrack = styled.div`
  height: 6px;
  border-radius: ${radii.full};
  background: var(--color-bg-alt);
  overflow: hidden;
  margin-top: 0.45rem;
`;

export const BudgetProgressFill = styled.div<{
  $pct: number;
  $over: boolean;
}>`
  height: 100%;
  width: ${({ $pct }) => `${Math.min(100, Math.max(0, $pct))}%`};
  background: ${({ $over }) => ($over ? '#DC2626' : 'var(--color-primary)')};
  transition: width 0.25s ease;
`;

export const ReceiptWrap = styled.div`
  max-width: 720px;
  margin: 0 auto;
  border-radius: ${radii.xl};
  border: 1px solid var(--color-border);
  background: var(--color-surface);
  padding: 1.75rem 1.25rem;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.05),
    0 12px 24px -4px rgb(0 0 0 / 0.08);

  ${media.md} {
    padding: 2.5rem 2rem;
  }
`;

export const ReferenceCodeBox = styled.div`
  display: inline-block;
  margin: 0.9rem 0;
  padding: 0.55rem 1.25rem;
  border-radius: ${radii.lg};
  border: 1px dashed var(--color-primary);
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-family: monospace;
  font-size: 1rem;
  font-weight: 800;
`;

export const SummaryLineRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.45rem 0;
  font-size: 0.875rem;
  color: var(--color-text);
`;
