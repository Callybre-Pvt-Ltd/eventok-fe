import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import {
  ActionButton,
  BuilderCtaInner,
  BuilderCtaSection,
  Description,
  Eyebrow,
  Heading,
  LeftDetails,
  PreviewBadge,
  PreviewHeader,
  PreviewList,
  PreviewRow,
  PreviewTitle,
  PreviewTotal,
  RightInteractivePreview,
  StepCopy,
  StepItem,
  StepNumber,
  StepsRow,
  StepSub,
  StepTitle,
  TotalAmount,
  TotalLabel,
} from './styled';

export function PackageBuilderCta() {
  return (
    <BuilderCtaSection>
      <BuilderCtaInner>
        <LeftDetails>
          <Eyebrow>One-Click Wedding &amp; Event Booking</Eyebrow>
          <Heading>
            Plan Your Entire Celebration <span>In One Place</span>
          </Heading>
          <Description>
            Choose a pre-designed Quick Smart Package or switch to Customize
            Event to pick Venue, Stage, Decor, Catering, Photography, DJ &amp;
            Wedding Entry — then send one consolidated request with live pricing
            and availability confirmation.
          </Description>

          <StepsRow>
            <StepItem>
              <StepNumber>1</StepNumber>
              <StepCopy>
                <StepTitle>Quick Smart Package or Customize Event</StepTitle>
                <StepSub>
                  Pick a ready wedding suite or customize Venue, Stage, Decor,
                  Catering, Photography, DJ &amp; Entry.
                </StepSub>
              </StepCopy>
            </StepItem>

            <StepItem>
              <StepNumber>2</StepNumber>
              <StepCopy>
                <StepTitle>Add Event Date, Location &amp; Guests</StepTitle>
                <StepSub>
                  Enter your celebration date, city, guest count &amp; custom
                  requirements once.
                </StepSub>
              </StepCopy>
            </StepItem>

            <StepItem>
              <StepNumber>3</StepNumber>
              <StepCopy>
                <StepTitle>One Consolidated Booking Request</StepTitle>
                <StepSub>
                  Get combined estimated pricing and live vendor availability
                  confirmation without calling vendors separately.
                </StepSub>
              </StepCopy>
            </StepItem>
          </StepsRow>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <ActionButton to={ROUTES.ONE_CLICK_BOOKING}>
              <Sparkles size={16} /> Explore Quick Smart Packages{' '}
              <ArrowRight size={16} />
            </ActionButton>
            <ActionButton
              to={ROUTES.PACKAGE_BUILDER}
              style={{
                background: 'var(--color-surface)',
                color: 'var(--color-primary)',
                border: '1.5px solid var(--color-primary)',
              }}
            >
              Customize Event <ArrowRight size={16} />
            </ActionButton>
          </div>
        </LeftDetails>

        <RightInteractivePreview>
          <PreviewHeader>
            <div>
              <PreviewTitle>Live Bundle Preview</PreviewTitle>
              <span
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                }}
              >
                Sample 1st Birthday Setup
              </span>
            </div>
            <PreviewBadge>Customizable</PreviewBadge>
          </PreviewHeader>

          <PreviewList>
            <PreviewRow>
              <span>Pastel Cloud Arch Backdrop</span>
              <span>₹4,200</span>
            </PreviewRow>
            <PreviewRow>
              <span>Custom Neon &apos;ONE&apos; Signage</span>
              <span>₹1,500</span>
            </PreviewRow>
            <PreviewRow>
              <span>Organic Balloon Pedestals (Set of 3)</span>
              <span>₹2,200</span>
            </PreviewRow>
            <PreviewRow>
              <span>Welcome Easel Board with Florals</span>
              <span>₹1,100</span>
            </PreviewRow>
          </PreviewList>

          <PreviewTotal>
            <div>
              <TotalLabel>Estimated Bundle Price</TotalLabel>
              <div
                style={{
                  fontSize: '0.7rem',
                  color: '#16a34a',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  marginTop: '0.2rem',
                }}
              >
                <Check size={12} /> Includes delivery, setup &amp; teardown
              </div>
            </div>
            <TotalAmount>₹9,000</TotalAmount>
          </PreviewTotal>
        </RightInteractivePreview>
      </BuilderCtaInner>
    </BuilderCtaSection>
  );
}
