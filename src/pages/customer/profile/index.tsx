import { useEffect, useState } from 'react';
import { Button, Input, Tag, message } from 'antd';
import { CheckCircle2, ShieldCheck, Store, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { BecomeVendorModal } from '@/components/vendor/become-vendor-modal';
import { ROUTES } from '@/constants/routes';
import { authService } from '@/services/authService';
import { useCustomerProfile } from './helper';
import {
  FormRow,
  IdentityPill,
  InputGroup,
  InputLabel,
  ProfileHeader,
  ProfileSection,
  ProfileSub,
  ProfileTitle,
  ProfileWrap,
  SaveWrap,
  SectionHeader,
  SectionTitle,
} from './styled';

export default function CustomerProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user, hasVendorAccount, refreshSession } = useCustomerProfile();

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [city, setCity] = useState(user?.city ?? '');
  const [isSaving, setIsSaving] = useState(false);
  const [becomeVendorOpen, setBecomeVendorOpen] = useState(false);

  useEffect(() => {
    if (!user) return;
    setName(prev => prev || user.name || '');
    setPhone(prev => prev || user.phone || '');
    setCity(prev => prev || user.city || '');
  }, [user]);

  const handleSave = async () => {
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    if (cleanPhone && !/^\+?[0-9]{10,15}$/.test(cleanPhone)) {
      message.error(t('auth.invalidPhone'));
      return;
    }
    setIsSaving(true);
    try {
      const normalizedPhone =
        cleanPhone && /^[0-9]{10}$/.test(cleanPhone)
          ? `+91${cleanPhone}`
          : cleanPhone || undefined;
      const res = await authService.updateMe({
        full_name: cleanName || undefined,
        phone: normalizedPhone,
      });
      if (res.error) {
        message.error(res.error);
        return;
      }
      await refreshSession();
      message.success('Profile details updated successfully');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <ProfileWrap>
      <ProfileHeader>
        <ProfileTitle>{t('customer.profileSettings')}</ProfileTitle>
        <ProfileSub>
          Manage your account identity, contact number, and partner access.
        </ProfileSub>
      </ProfileHeader>

      {/* Personal Information */}
      <ProfileSection>
        <SectionHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={18} color="var(--color-primary)" />
            <SectionTitle>Personal Details</SectionTitle>
          </div>
          {user?.role === 'vendor' || hasVendorAccount ? (
            <Tag color="orange">VENDOR PARTNER</Tag>
          ) : user?.role === 'admin' || user?.role === 'super_admin' ? (
            <Tag color="red">ADMIN</Tag>
          ) : null}
        </SectionHeader>

        <FormRow>
          <InputGroup>
            <InputLabel>{t('auth.name')}</InputLabel>
            <Input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your full name"
              size="large"
            />
          </InputGroup>

          <InputGroup>
            <InputLabel>{t('auth.mobileNumber')}</InputLabel>
            <Input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder={t('auth.mobilePlaceholder')}
              size="large"
            />
          </InputGroup>

          <InputGroup>
            <InputLabel>{t('auth.city')}</InputLabel>
            <Input
              value={city}
              onChange={e => setCity(e.target.value)}
              placeholder="Your primary celebration city"
              size="large"
            />
          </InputGroup>
        </FormRow>

        <SaveWrap>
          <Button
            type="primary"
            size="large"
            loading={isSaving}
            onClick={() => void handleSave()}
          >
            {t('common.save')}
          </Button>
        </SaveWrap>
      </ProfileSection>

      {/* Become a Vendor / Partner Access */}
      <ProfileSection>
        <SectionHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Store size={18} color="var(--color-primary)" />
            <SectionTitle>
              {hasVendorAccount
                ? t('customer.openVendorPortal')
                : t('customer.becomeVendor')}
            </SectionTitle>
          </div>
        </SectionHeader>
        <p
          style={{
            margin: 0,
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          {hasVendorAccount
            ? t('customer.openVendorPortalDesc')
            : t('customer.becomeVendorDesc')}
        </p>
        <SaveWrap>
          {hasVendorAccount ? (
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
              onClick={() => setBecomeVendorOpen(true)}
            >
              {t('customer.becomeVendor')}
            </Button>
          )}
        </SaveWrap>
      </ProfileSection>

      {/* Account Security & Identity */}
      <ProfileSection>
        <SectionHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={18} color="var(--color-primary)" />
            <SectionTitle>Authentication & Security</SectionTitle>
          </div>
        </SectionHeader>

        <InputGroup>
          <InputLabel>{t('auth.email')}</InputLabel>
          <IdentityPill>
            <span>{user?.email || 'Authenticated User'}</span>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                color: '#16a34a',
              }}
            >
              <CheckCircle2 size={16} />
              <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                Verified Clerk Identity
              </span>
            </div>
          </IdentityPill>
        </InputGroup>

        <p
          style={{
            margin: 0,
            fontSize: '0.8rem',
            color: 'var(--color-text-secondary)',
          }}
        >
          Your login credentials and multi-factor authentication are securely
          managed by Clerk.
        </p>
      </ProfileSection>

      <BecomeVendorModal
        open={becomeVendorOpen}
        onClose={() => setBecomeVendorOpen(false)}
        onSuccess={() => navigate(ROUTES.VENDOR_DASHBOARD)}
      />
    </ProfileWrap>
  );
}
