import React,{useState,useEffect} from 'react';
import {Button,Input,Select,Typography,Upload,message} from 'antd';
import type {UploadProps} from 'antd';import {UploadOutlined,ReloadOutlined} from '@ant-design/icons';
import {BRAND_TOKENS,type AdminProfile,type MenuKey} from '../data/dashboardData';
import BlogsView from './BlogsView';import TeamView from './TeamView';import UserAvatar,{generateAvatarDataUrl} from './UserAvatar';
import {RequestInbox,HiringDesk,LiveAnalytics} from './WebsiteDesk';
import { GalleryDesk } from './GalleryDesk';
import MeetingsCalendarView from './MeetingsCalendarView';
const { Title, Text } = Typography;

interface SectionViewsProps {
  activeMenu: Exclude<MenuKey, 'home'>;
  profile: AdminProfile;
  onUpdateProfile: (next: AdminProfile) => void;
}


export const SectionViews: React.FC<SectionViewsProps> = ({
  activeMenu,
  profile,
  onUpdateProfile,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [draftName, setDraftName] = useState(profile.name);
  const [draftAvatar, setDraftAvatar] = useState<string | undefined>(
    profile.avatarUrl
  );
  const [draftSalutation, setDraftSalutation] = useState<
    AdminProfile['salutation']
  >(profile.salutation ?? "Sir/Ma'am");

  useEffect(() => {
    setDraftName(profile.name);
    setDraftAvatar(profile.avatarUrl);
    setDraftSalutation(profile.salutation ?? "Sir/Ma'am");
  }, [profile]);

  if(activeMenu==='analytics') return <LiveAnalytics/>;
  if(activeMenu==='customers') return <RequestInbox section="leads"/>;
  if(activeMenu==='gallery') return <GalleryDesk />;
  if(activeMenu==='meetings') return <MeetingsCalendarView />;
  if (activeMenu === 'blogs') {
    return <BlogsView authorName={profile.name} />;
  }

  if (activeMenu === 'careers') {
    return <HiringDesk />;
  }

  if (activeMenu === 'team') {
    return <TeamView currentUserEmail={profile.email} />;
  }

  // Profile Settings view (change name + upload avatar)
  const handleAvatarUpload: UploadProps['beforeUpload'] = (file) => {
    if (!file.type.startsWith('image/')) {
      messageApi.error('Please upload an image file (PNG, JPG, or WebP).');
      return Upload.LIST_IGNORE;
    }
    if (file.size > 2 * 1024 * 1024) {
      messageApi.error('Avatar image must be smaller than 2 MB.');
      return Upload.LIST_IGNORE;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraftAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
    return false;
  };

  const handleSaveProfile = () => {
    const trimmed = draftName.trim();
    if (!trimmed) {
      messageApi.error('Please enter your display name.');
      return;
    }
    onUpdateProfile({
      ...profile,
      name: trimmed,
      avatarUrl: draftAvatar,
      salutation: draftSalutation,
    });
    messageApi.success('Profile updated.');
  };

  const avatarPresets = [0, 1, 2, 3, 4, 5];

  return (
    <div
      className="dash-view-transition dash-card"
      style={{ padding: 28, maxWidth: 640 }}
    >
      {contextHolder}
      <Title level={4} className="font-display" style={{ marginTop: 0, marginBottom: 4 }}>
        Profile Settings
      </Title>
      <Text style={{ color: BRAND_TOKENS.bodySlate, display: 'block', marginBottom: 24 }}>
        Update your display name and profile avatar shown across the admin portal.
      </Text>

      {/* Avatar Upload & GitHub-style Default Identicon */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 20,
          padding: 18,
          borderRadius: 12,
          backgroundColor: BRAND_TOKENS.surfaceGray,
          border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
          marginBottom: 22,
        }}
      >
        <UserAvatar
          seed={draftName || profile.email}
          src={draftAvatar}
          size={76}
          style={{ border: `2px solid ${BRAND_TOKENS.pureCanvas}`, boxShadow: '0 4px 12px rgba(10,10,10,0.08)' }}
        />

        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ fontWeight: 600, fontSize: 14, color: BRAND_TOKENS.primaryInk, marginBottom: 6 }}>
            Profile Avatar
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
            <Upload
              accept="image/*"
              showUploadList={false}
              beforeUpload={handleAvatarUpload}
            >
              <Button icon={<UploadOutlined />} style={{ borderRadius: 8 }}>
                Upload Avatar
              </Button>
            </Upload>

            {draftAvatar && (
              <Button
                icon={<ReloadOutlined />}
                onClick={() => setDraftAvatar(undefined)}
                style={{ borderRadius: 8 }}
              >
                Reset to Default
              </Button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Text style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
              Avatar presets:
            </Text>
            {avatarPresets.map((paletteIdx) => {
              const presetUrl = generateAvatarDataUrl(
                draftName || profile.email,
                draftName || profile.name,
                paletteIdx
              );
              const isSelected = draftAvatar === presetUrl;
              return (
                <button
                  key={paletteIdx}
                  type="button"
                  title="Use this avatar style"
                  onClick={() => setDraftAvatar(presetUrl)}
                  style={{
                    padding: 0,
                    border: isSelected
                      ? `2px solid ${BRAND_TOKENS.primaryBlue}`
                      : `1px solid ${BRAND_TOKENS.borderSubtle}`,
                    borderRadius: '50%',
                    overflow: 'hidden',
                    width: 30,
                    height: 30,
                    cursor: 'pointer',
                    background: 'transparent',
                  }}
                >
                  <img
                    src={presetUrl}
                    alt="Avatar style preset"
                    style={{ width: '100%', height: '100%', display: 'block' }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Name & Email Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        <div>
          <label
            htmlFor="admin-display-name"
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: BRAND_TOKENS.primaryInk,
              marginBottom: 6,
            }}
          >
            Display Name
          </label>
          <Input
            id="admin-display-name"
            size="large"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            placeholder="Enter your display name"
            className="auth-input-surface"
          />
        </div>

        <div>
          <label
            htmlFor="admin-salutation"
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: BRAND_TOKENS.primaryInk,
              marginBottom: 6,
            }}
          >
            Greeting Title
          </label>
          <Select
            id="admin-salutation"
            size="large"
            value={draftSalutation}
            onChange={(val) => setDraftSalutation(val)}
            style={{ width: '100%' }}
            options={[
              { label: "Sir / Ma'am", value: "Sir/Ma'am" },
              { label: 'Sir', value: 'Sir' },
              { label: "Ma'am", value: "Ma'am" },
              { label: 'Name Only', value: 'None' },
            ]}
          />
        </div>

        <div>
          <label
            htmlFor="admin-email-readonly"
            style={{
              display: 'block',
              fontSize: 13,
              fontWeight: 600,
              color: BRAND_TOKENS.primaryInk,
              marginBottom: 6,
            }}
          >
            Work Email
          </label>
          <Input
            id="admin-email-readonly"
            size="large"
            value={profile.email}
            disabled
          />
        </div>
      </div>

      <Button
        type="primary"
        size="large"
        onClick={handleSaveProfile}
        style={{
          backgroundColor: BRAND_TOKENS.primaryBlue,
          borderColor: BRAND_TOKENS.primaryBlue,
          fontWeight: 600,
          borderRadius: 10,
          padding: '0 24px',
        }}
      >
        Save Changes
      </Button>
    </div>
  );
};

export default SectionViews;
