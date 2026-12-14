import React, { useEffect, useState } from 'react';
import {
  Button,
  Drawer,
  Grid,
  Tooltip,
  Typography,
} from 'antd';
import {
  BarChartOutlined,
  CalendarOutlined,
  CloseOutlined,
  DoubleLeftOutlined,
  DoubleRightOutlined,
  FileTextOutlined,
  GlobalOutlined,
  HomeOutlined,
  IdcardOutlined,
  PictureOutlined,
  LogoutOutlined,
  MenuOutlined,
  SettingOutlined,
  TeamOutlined,
  UserSwitchOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import artMediaLogo from '../assets/art-media-logo.png';
import DashboardHome from '../components/DashboardHome';
import SectionViews from '../components/SectionViews';
import UserAvatar from '../components/UserAvatar';
import {
  BRAND_TOKENS,
  type AdminProfile,
  type MenuKey,
} from '../data/dashboardData';
import {
  ApiError,
  fetchCurrentAdmin,
  getAuthToken,
  logoutAdmin,
  toAdminProfile,
  updateCurrentAdmin,
} from '../lib/api';

const PROFILE_STORAGE_KEY = 'artmedia_admin_profile';

const DEFAULT_PROFILE: AdminProfile = {
  name: 'Art Media Admin',
  email: 'admin@artmediaadvt.com',
  salutation: "Sir/Ma'am",
};

function loadSavedProfile(): AdminProfile {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<AdminProfile>;
    return {
      name: parsed.name || DEFAULT_PROFILE.name,
      email: parsed.email || DEFAULT_PROFILE.email,
      avatarUrl: parsed.avatarUrl,
      salutation: parsed.salutation ?? DEFAULT_PROFILE.salutation,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

function getTimeBasedGreeting(date: Date, profile: AdminProfile): string {
  const hour = date.getHours();
  const timePrefix =
    hour >= 5 && hour < 12
      ? 'Good Morning'
      : hour >= 12 && hour < 17
        ? 'Good Afternoon'
        : 'Good Evening';

  const salutation = profile.salutation ?? "Sir/Ma'am";
  const hasCustomName =
    Boolean(profile.name.trim()) && profile.name !== DEFAULT_PROFILE.name;

  if (salutation === 'None') {
    return `${timePrefix}, ${profile.name}!`;
  }
  if (salutation === 'Sir' || salutation === "Ma'am") {
    return hasCustomName
      ? `${timePrefix}, ${profile.name} ${salutation}!`
      : `${timePrefix}, ${salutation}!`;
  }
  return hasCustomName
    ? `${timePrefix}, ${profile.name} (Sir/Ma'am)!`
    : `${timePrefix}, Sir/Ma'am!`;
}

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

interface NavItemConfig {
  key: MenuKey;
  label: string;
  icon: React.ReactNode;
}

const PRIMARY_MENU_ITEMS: NavItemConfig[] = [
  { key: 'home', label: 'Home', icon: <HomeOutlined /> },
  { key: 'analytics', label: 'Analytics', icon: <BarChartOutlined /> },
  { key: 'customers', label: 'Customers', icon: <UserSwitchOutlined /> },
  { key: 'meetings', label: 'Meetings', icon: <CalendarOutlined /> },
  { key: 'gallery', label: 'Media Gallery', icon: <PictureOutlined /> },
  { key: 'blogs', label: 'Blogs', icon: <FileTextOutlined /> },
  { key: 'careers', label: 'Careers', icon: <IdcardOutlined /> },
  { key: 'team', label: 'Team', icon: <TeamOutlined /> },
];

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const screens = useBreakpoint();
  const isDesktop = Boolean(screens.lg);
  const isTabletUp = Boolean(screens.sm);

  const [activeMenu, setActiveMenu] = useState<MenuKey>('home');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [profile, setProfile] = useState<AdminProfile>(loadSavedProfile);
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!getAuthToken()) {
      navigate('/login', { replace: true });
      return;
    }

    let cancelled = false;
    fetchCurrentAdmin()
      .then((user) => {
        if (cancelled) return;
        const mapped = toAdminProfile(user);
        setProfile(mapped);
        try {
          localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(mapped));
        } catch {
          // Ignore storage errors
        }
      })
      .catch((err) => {
        if (!cancelled && err instanceof ApiError && err.status === 401) {
          navigate('/login', { replace: true });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const handleUpdateProfile = (next: AdminProfile) => {
    setProfile(next);
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    void updateCurrentAdmin({
      name: next.name,
      avatarUrl: next.avatarUrl ?? null,
      salutation: next.salutation,
    }).catch(() => undefined);
  };

  const handleSelectMenu = (key: MenuKey) => {
    setActiveMenu(key);
    setMobileDrawerOpen(false);
  };

  const renderSidebarContent = (collapsed: boolean) => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        maxHeight: '100dvh',
        padding: collapsed
          ? '18px 12px'
          : isDesktop
            ? '18px 14px'
            : '12px 12px',
        backgroundColor: BRAND_TOKENS.surfaceGray,
      }}
    >
      {/* Top Brand Logo + Collapse Button */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: collapsed
            ? '4px 0'
            : isDesktop
              ? '6px 0 8px'
              : '2px 0 4px',
          marginBottom: isDesktop ? 16 : 10,
          minHeight: isDesktop ? 44 : 38,
          flexShrink: 0,
        }}
      >
        {!collapsed && (
          <img
            src={artMediaLogo}
            alt="Art Media Ads (P) Limited"
            onClick={() => handleSelectMenu('home')}
            style={{
              height: isDesktop ? 62 : 46,
              width: 'auto',
              objectFit: 'contain',
              cursor: 'pointer',
              mixBlendMode: 'multiply',
              filter: 'contrast(1.08)',
            }}
          />
        )}

        {isDesktop ? (
          <Tooltip title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            <Button
              type="text"
              size="small"
              icon={collapsed ? <DoubleRightOutlined /> : <DoubleLeftOutlined />}
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              style={{
                color: BRAND_TOKENS.mutedText,
                borderRadius: 8,
                position: collapsed ? 'static' : 'absolute',
                right: 0,
                top: 2,
              }}
            />
          </Tooltip>
        ) : (
          <Button
            type="text"
            size="small"
            aria-label="Close navigation"
            icon={<CloseOutlined />}
            onClick={() => setMobileDrawerOpen(false)}
            style={{
              color: BRAND_TOKENS.mutedText,
              borderRadius: 8,
              position: 'absolute',
              right: 0,
              top: 2,
            }}
          />
        )}
      </div>

      {/* Primary Menu */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          paddingRight: 2,
          paddingBottom: isDesktop ? 12 : 8,
        }}
      >
        <nav
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: isDesktop ? 8 : 4,
          }}
        >
          {PRIMARY_MENU_ITEMS.map((item) => {
            const isActive = activeMenu === item.key;
            const btn = (
              <button
                key={item.key}
                type="button"
                onClick={() => handleSelectMenu(item.key)}
                className={`dash-nav-item dash-nav-item-primary ${isActive ? 'dash-nav-item-active' : ''}`}
                style={{
                  flex: 1,
                  minHeight: isDesktop ? 46 : 38,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  padding: collapsed
                    ? '10px 0'
                    : isDesktop
                      ? '10px 14px'
                      : '7px 12px',
                }}
              >
                <span className={`dash-nav-icon dash-nav-icon-${item.key}`}>
                  {item.icon}
                </span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            );

            return collapsed ? (
              <Tooltip key={item.key} title={item.label} placement="right">
                {btn}
              </Tooltip>
            ) : (
              btn
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Utility Controls */}
      <div
        style={{
          paddingTop: isDesktop ? 14 : 10,
          borderTop: `1px solid ${BRAND_TOKENS.borderSubtle}`,
          flexShrink: 0,
        }}
      >
        {!collapsed && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: isDesktop ? '9px 10px' : '7px 10px',
              borderRadius: 10,
              backgroundColor: BRAND_TOKENS.pureCanvas,
              border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
              marginBottom: isDesktop ? 8 : 4,
            }}
          >
            <UserAvatar
              seed={profile.name}
              src={profile.avatarUrl}
              size={34}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_TOKENS.primaryInk,
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {profile.name}
              </div>
              <div
                style={{
                  fontSize: 11.5,
                  color: BRAND_TOKENS.mutedText,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {profile.email}
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => handleSelectMenu('settings')}
          className={`dash-nav-item ${activeMenu === 'settings' ? 'dash-nav-item-active' : ''}`}
          style={{
            justifyContent: collapsed ? 'center' : 'flex-start',
            padding: collapsed
              ? '10px 0'
              : isDesktop
                ? '10px 12px'
                : '7px 12px',
          }}
        >
          <span className="dash-nav-icon dash-nav-icon-settings">
            <SettingOutlined />
          </span>
          {!collapsed && <span>Settings</span>}
        </button>

        <button
          type="button"
          onClick={() => {
            void logoutAdmin().finally(() => navigate('/login'));
          }}
          className="dash-nav-item"
          style={{
            justifyContent: collapsed ? 'center' : 'flex-start',
            padding: collapsed
              ? '10px 0'
              : isDesktop
                ? '10px 12px'
                : '7px 12px',
          }}
        >
          <span className="dash-nav-icon dash-nav-icon-logout">
            <LogoutOutlined />
          </span>
          {!collapsed && <span>Log out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        backgroundColor: BRAND_TOKENS.pureCanvas,
      }}
    >
      {/* Desktop Sidebar */}
      {isDesktop && (
        <aside
          style={{
            width: sidebarCollapsed ? 74 : 248,
            flexShrink: 0,
            borderRight: `1px solid ${BRAND_TOKENS.borderSubtle}`,
            position: 'sticky',
            top: 0,
            height: '100vh',
            transition: 'width 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
            overflow: 'hidden',
          }}
        >
          {renderSidebarContent(sidebarCollapsed)}
        </aside>
      )}

      {/* Mobile Drawer */}
      <Drawer
        placement="left"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        styles={{
          body: {
            padding: 0,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          },
          wrapper: {
            width: isTabletUp ? 276 : 'min(82vw, 268px)',
          },
        }}
        closable={false}
      >
        {renderSidebarContent(false)}
      </Drawer>

      {/* Main Workspace */}
      <main
        style={{
          flex: 1,
          minWidth: 0,
          backgroundColor: BRAND_TOKENS.pureCanvas,
          padding: isDesktop
            ? '28px 36px 40px'
            : isTabletUp
              ? '22px 24px 32px'
              : '14px 14px 24px',
        }}
      >
        <div style={{ maxWidth: 1240, margin: '0 auto' }}>
          {/* Top Header */}
          <header
            className="dash-animate-up"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: isTabletUp ? 16 : 10,
              marginBottom: isTabletUp ? 20 : 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: isTabletUp ? 12 : 10, minWidth: 0 }}>
              {!isDesktop && (
                <Button
                  icon={<MenuOutlined />}
                  aria-label="Open navigation menu"
                  onClick={() => setMobileDrawerOpen(true)}
                  style={{
                    borderRadius: 10,
                    width: 40,
                    height: 40,
                    flexShrink: 0,
                  }}
                />
              )}
              <div style={{ minWidth: 0 }}>
                <Title
                  level={2}
                  className="font-display"
                  style={{
                    margin: 0,
                    fontSize: isDesktop ? 28 : isTabletUp ? 23 : 19,
                    fontWeight: 800,
                    color: BRAND_TOKENS.primaryInk,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.2,
                  }}
                >
                  {getTimeBasedGreeting(now, profile)}
                </Title>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Button
                href="https://artmediaadvt.com"
                target="_blank"
                rel="noreferrer"
                className="open-site-btn"
              >
                <span className="open-site-globe">
                  <GlobalOutlined />
                </span>
                <span>Open Site</span>
                <span className="open-site-arrow" aria-hidden="true">
                  ↗
                </span>
              </Button>
            </div>
          </header>

          {/* Dismissible Notice Strip */}
          {bannerVisible && (
            <div
              className="dash-animate-up dash-delay-1"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                padding: '11px 16px',
                borderRadius: 12,
                backgroundColor: BRAND_TOKENS.surfaceGray,
                border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                marginBottom: 24,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 999,
                    backgroundColor: BRAND_TOKENS.softTint,
                    color: BRAND_TOKENS.primaryBlue,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  What&apos;s new!
                </span>
                <Text style={{ fontSize: 13.5, color: BRAND_TOKENS.primaryInk, fontWeight: 500 }}>
                  5 new campaign inquiries and 2 blog drafts are ready for review.
                </Text>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <button
                  type="button"
                  onClick={() => handleSelectMenu('customers')}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 600,
                    color: BRAND_TOKENS.primaryBlue,
                  }}
                >
                  Review Leads
                </button>
                <button
                  type="button"
                  aria-label="Dismiss notice"
                  onClick={() => setBannerVisible(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 4,
                    cursor: 'pointer',
                    color: BRAND_TOKENS.mutedText,
                    display: 'inline-flex',
                  }}
                >
                  <CloseOutlined style={{ fontSize: 12 }} />
                </button>
              </div>
            </div>
          )}

          {/* Active Workspace View */}
          {activeMenu === 'home' ? (
            <DashboardHome onNavigate={handleSelectMenu} />
          ) : (
            <SectionViews
              activeMenu={activeMenu}
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
