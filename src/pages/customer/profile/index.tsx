import dayjs from 'dayjs';
import { Button, Input, Skeleton, Tag } from 'antd';
import {
  CalendarClock,
  CheckCircle2,
  CreditCard,
  MapPin,
  MessageSquare,
  Phone,
  Plus,
  ShieldCheck,
  Store,
  User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { AddressCard, AddressFormModal } from '@/components/addresses';
import { MobileOtpPanel } from '@/components/auth/mobile-otp-panel';
import { ErrorState } from '@/components/global/error-state';
import { BecomeVendorModal } from '@/components/vendor/become-vendor-modal';
import { ROUTES } from '@/constants/routes';
import { useCustomerProfile } from './helper';
import {
  AddressGrid,
  EmptyAddressesCard,
  FormRow,
  IdentityPill,
  InputGroup,
  InputLabel,
  MutedCopy,
  PhoneEditCard,
  PhoneStatusRow,
  ProfileHeader,
  ProfileSection,
  ProfileSub,
  ProfileTitle,
  ProfileWrap,
  QuickActionsRow,
  SaveWrap,
  SectionHeader,
  SectionTitle,
  SectionTitleRow,
  SmallNote,
  VerifiedBadge,
} from './styled';

export default function CustomerProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const profile = useCustomerProfile();

  return (
    <ProfileWrap>
      <ProfileHeader>
        <ProfileTitle>{t('customer.profileTitle')}</ProfileTitle>
        <ProfileSub>{t('customer.profileSubtitle')}</ProfileSub>
      </ProfileHeader>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <User size={18} aria-hidden="true" />
            <SectionTitle>{t('customer.personalInfo')}</SectionTitle>
          </SectionTitleRow>
          {profile.user?.role === 'vendor' || profile.hasVendorAccount ? (
            <Tag color="orange">VENDOR PARTNER</Tag>
          ) : profile.user?.role === 'admin' ||
            profile.user?.role === 'super_admin' ? (
            <Tag color="red">ADMIN</Tag>
          ) : (
            <Tag color="default">CUSTOMER</Tag>
          )}
        </SectionHeader>

        <FormRow>
          <InputGroup>
            <InputLabel>{t('customer.fullNameLabel')}</InputLabel>
            <Input
              value={profile.name}
              onChange={e => profile.setName(e.target.value)}
              placeholder={t('customer.addressFullNamePlaceholder')}
              size="large"
              maxLength={150}
            />
          </InputGroup>

          <InputGroup>
            <InputLabel>{t('customer.accountRole')}</InputLabel>
            <IdentityPill>
              <span>
                {profile.user?.role?.replace('_', ' ').toUpperCase() ||
                  'CUSTOMER'}
              </span>
              {profile.user?.createdAt && (
                <SmallNote>
                  {t('customer.accountSince')}:{' '}
                  {dayjs(profile.user.createdAt).format('MMM YYYY')}
                </SmallNote>
              )}
            </IdentityPill>
          </InputGroup>
        </FormRow>

        <SaveWrap>
          <Button
            type="primary"
            size="large"
            loading={profile.isSavingProfile}
            onClick={() => void profile.handleSaveProfile()}
          >
            {t('customer.saveProfile')}
          </Button>
        </SaveWrap>
      </ProfileSection>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <Phone size={18} aria-hidden="true" />
            <SectionTitle>{t('customer.phoneLabel')}</SectionTitle>
          </SectionTitleRow>
          {profile.isPhoneVerified ? (
            <Tag color="green">{t('customer.phoneVerifiedBadge')}</Tag>
          ) : profile.user?.phone ? (
            <Tag color="orange">{t('customer.phoneUnverifiedBadge')}</Tag>
          ) : (
            <Tag color="red">{t('customer.phoneMissingBadge')}</Tag>
          )}
        </SectionHeader>

        <PhoneStatusRow>
          <IdentityPill>
            <span>
              {profile.user?.phone || t('customer.phoneMissingBadge')}
            </span>
            {profile.isPhoneVerified ? (
              <VerifiedBadge>
                <CheckCircle2 size={16} aria-hidden="true" />
                <span>{t('customer.phoneVerifiedBadge')}</span>
              </VerifiedBadge>
            ) : null}
          </IdentityPill>

          {!profile.editingPhone && (
            <Button
              type={profile.isPhoneVerified ? 'default' : 'primary'}
              onClick={profile.startPhoneEdit}
            >
              {t('customer.phoneChangeOrVerify')}
            </Button>
          )}
        </PhoneStatusRow>

        <SmallNote>{t('customer.phoneVerifyPendingNote')}</SmallNote>

        {profile.editingPhone && (
          <PhoneEditCard>
            <MobileOtpPanel
              phone={profile.pendingPhone}
              onPhoneChange={profile.setPendingPhone}
              allowPhoneEdit
              allowSaveWithoutSms
              secondaryAction={{
                label: t('customer.cancelPhoneEdit'),
                onClick: profile.cancelPhoneEdit,
              }}
              onVerified={profile.handlePhoneVerified}
              onSavedUnverified={profile.handlePhoneSavedPending}
            />
          </PhoneEditCard>
        )}
      </ProfileSection>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <MapPin size={18} aria-hidden="true" />
            <SectionTitle>{t('customer.savedAddressesTitle')}</SectionTitle>
          </SectionTitleRow>
          <Button
            type="primary"
            icon={<Plus size={16} />}
            onClick={profile.openAddAddress}
          >
            {t('customer.addNewAddress')}
          </Button>
        </SectionHeader>

        <MutedCopy>{t('customer.savedAddressesSubtitle')}</MutedCopy>

        {profile.addressesLoading ? (
          <Skeleton active paragraph={{ rows: 3 }} />
        ) : profile.addressesError ? (
          <ErrorState
            message={profile.addressesError}
            onRetry={() => void profile.refetchAddresses()}
          />
        ) : profile.addresses.length === 0 ? (
          <EmptyAddressesCard>
            <SectionTitle>{t('customer.noAddressesTitle')}</SectionTitle>
            <MutedCopy>{t('customer.noAddressesDesc')}</MutedCopy>
            <Button
              type="primary"
              icon={<Plus size={16} />}
              onClick={profile.openAddAddress}
            >
              {t('customer.addNewAddress')}
            </Button>
          </EmptyAddressesCard>
        ) : (
          <AddressGrid>
            {profile.addresses.map(address => (
              <AddressCard
                key={address.id}
                address={address}
                busy={profile.mutatingAddressId === address.id}
                onEdit={profile.openEditAddress}
                onSetDefault={id => void profile.handleSetDefaultAddress(id)}
                onDelete={id => void profile.handleDeleteAddress(id)}
              />
            ))}
          </AddressGrid>
        )}

        <SmallNote>{t('customer.addressSnapshotNote')}</SmallNote>
      </ProfileSection>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <CalendarClock size={18} aria-hidden="true" />
            <SectionTitle>{t('customer.bookingHistory')}</SectionTitle>
          </SectionTitleRow>
        </SectionHeader>

        <QuickActionsRow>
          <Button
            type="default"
            icon={<CalendarClock size={16} />}
            onClick={() => navigate(ROUTES.CUSTOMER_BOOKINGS)}
          >
            {t('customer.bookingHistory')}
          </Button>
          <Button
            type="default"
            icon={<CreditCard size={16} />}
            onClick={() => navigate(ROUTES.CUSTOMER_PAYMENTS)}
          >
            {t('customer.paymentHistory')}
          </Button>
          <Button
            type="default"
            icon={<MessageSquare size={16} />}
            onClick={() => navigate(ROUTES.CUSTOMER_CHAT)}
          >
            {t('customer.chatWithAdmin')}
          </Button>
        </QuickActionsRow>
      </ProfileSection>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <Store size={18} aria-hidden="true" />
            <SectionTitle>
              {profile.hasVendorAccount
                ? t('customer.openVendorPortal')
                : t('customer.becomeVendor')}
            </SectionTitle>
          </SectionTitleRow>
        </SectionHeader>
        <MutedCopy>
          {profile.hasVendorAccount
            ? t('customer.openVendorPortalDesc')
            : t('customer.becomeVendorDesc')}
        </MutedCopy>
        <SaveWrap>
          {profile.hasVendorAccount ? (
            <Button
              type="primary"
              size="large"
              icon={<Store size={16} />}
              onClick={() => navigate(ROUTES.VENDOR_DASHBOARD)}
            >
              {t('customer.openVendorPortal')}
            </Button>
          ) : (
            <Button
              type="primary"
              size="large"
              icon={<Store size={16} />}
              onClick={() => profile.setBecomeVendorOpen(true)}
            >
              {t('customer.becomeVendor')}
            </Button>
          )}
        </SaveWrap>
      </ProfileSection>

      <ProfileSection>
        <SectionHeader>
          <SectionTitleRow>
            <ShieldCheck size={18} aria-hidden="true" />
            <SectionTitle>{t('customer.emailLabel')}</SectionTitle>
          </SectionTitleRow>
        </SectionHeader>

        <InputGroup>
          <InputLabel>{t('customer.emailLabel')}</InputLabel>
          <IdentityPill>
            <span>{profile.user?.email || '—'}</span>
            <VerifiedBadge>
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{t('customer.emailManagedHint')}</span>
            </VerifiedBadge>
          </IdentityPill>
        </InputGroup>
      </ProfileSection>

      <AddressFormModal
        open={profile.addressModalOpen}
        address={profile.editingAddress}
        saving={profile.isSavingAddress}
        prefillDefaults={{
          fullName: profile.user?.name,
          mobileNumber: profile.user?.phone,
          city: profile.user?.city,
        }}
        onCancel={profile.closeAddressModal}
        onSubmit={profile.handleSaveAddress}
      />

      <BecomeVendorModal
        open={profile.becomeVendorOpen}
        onClose={() => profile.setBecomeVendorOpen(false)}
        onSuccess={() => navigate(ROUTES.VENDOR_DASHBOARD)}
      />
    </ProfileWrap>
  );
}
