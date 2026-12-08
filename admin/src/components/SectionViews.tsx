import React, { useEffect, useState } from 'react';
import {
  Button,
  Input,
  Popconfirm,
  Progress,
  Select,
  Table,
  Tag,
  Typography,
  Upload,
  message,
} from 'antd';
import type { UploadProps } from 'antd';
import {
  DeleteOutlined,
  DownloadOutlined,
  ReloadOutlined,
  SearchOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import {
  BRAND_TOKENS,
  CUSTOMER_LEADS,
  TOP_PAGES_ANALYTICS,
  TRAFFIC_SOURCES,
  type AdminProfile,
  type CustomerLead,
  type MenuKey,
} from '../data/dashboardData';
import BlogsView from './BlogsView';
import CareersView from './CareersView';
import TeamView from './TeamView';
import TrafficAreaChart from './TrafficAreaChart';
import UserAvatar, { generateAvatarDataUrl } from './UserAvatar';
import { CHART_SERIES_BY_PERIOD } from '../data/dashboardData';

const { Title, Text } = Typography;

interface SectionViewsProps {
  activeMenu: Exclude<MenuKey, 'home'>;
  profile: AdminProfile;
  onUpdateProfile: (next: AdminProfile) => void;
}

const LEAD_STATUS_COLOR: Record<CustomerLead['status'], string> = {
  New: 'blue',
  Contacted: 'gold',
  'Proposal Sent': 'purple',
  Closed: 'green',
};

export const SectionViews: React.FC<SectionViewsProps> = ({
  activeMenu,
  profile,
  onUpdateProfile,
}) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [leads, setLeads] = useState<CustomerLead[]>(() => {
    try {
      const raw = localStorage.getItem('artmedia_customer_leads_v1');
      if (raw) return JSON.parse(raw) as CustomerLead[];
    } catch {
      // Ignore storage errors
    }
    return CUSTOMER_LEADS;
  });
  const [leadFilter, setLeadFilter] = useState<string>('ALL');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('artmedia_customer_leads_v1', JSON.stringify(leads));
    } catch {
      // Ignore storage errors
    }
  }, [leads]);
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

  if (activeMenu === 'analytics') {
    const series = CHART_SERIES_BY_PERIOD.last_year;
    return (
      <div className="dash-view-transition" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {contextHolder}
        <div className="careers-kpi-grid">
          {[
            { label: 'Total Page Views (YTD)', val: '892,400', delta: '+19.8%' },
            { label: 'Unique Visitors', val: '314,800', delta: '+15.6%' },
            { label: 'Avg. Session Duration', val: '3m 28s', delta: '+0m 24s' },
            { label: 'Inquiry Conversion', val: '4.6%', delta: '+0.8%' },
          ].map((stat) => (
            <div key={stat.label} className="dash-kpi-tile">
              <div style={{ fontSize: 12.5, color: BRAND_TOKENS.bodySlate, marginBottom: 8 }}>
                {stat.label}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="font-display" style={{ fontSize: 24, fontWeight: 700 }}>
                  {stat.val}
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 600,
                    padding: '2px 8px',
                    borderRadius: 8,
                    backgroundColor: BRAND_TOKENS.positiveBg,
                    color: BRAND_TOKENS.positiveText,
                  }}
                >
                  {stat.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="dash-card" style={{ padding: 22 }}>
          <Title level={5} className="font-display" style={{ marginTop: 0, marginBottom: 12 }}>
            Annual Visitor &amp; Lead Velocity
          </Title>
          <TrafficAreaChart points={series.points} periodKey="analytics_year" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 20,
          }}
        >
          <div className="dash-card" style={{ padding: 20 }}>
            <Title level={5} className="font-display" style={{ marginTop: 0, marginBottom: 16 }}>
              Top Performing Pages
            </Title>
            <Table
              size="small"
              pagination={false}
              scroll={{ x: 'max-content' }}
              dataSource={TOP_PAGES_ANALYTICS}
              rowKey="page"
              columns={[
                {
                  title: 'Page',
                  dataIndex: 'title',
                  render: (val, row) => (
                    <div>
                      <div style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>{val}</div>
                      <div style={{ fontSize: 11.5, color: BRAND_TOKENS.mutedText }}>{row.page}</div>
                    </div>
                  ),
                },
                { title: 'Views', dataIndex: 'views', align: 'right' },
                { title: 'Avg. Time', dataIndex: 'avgTime', align: 'right' },
                { title: 'Bounce', dataIndex: 'bounce', align: 'right' },
              ]}
            />
          </div>

          <div className="dash-card" style={{ padding: 20 }}>
            <Title level={5} className="font-display" style={{ marginTop: 0, marginBottom: 16 }}>
              Acquisition Channels
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {TRAFFIC_SOURCES.map((src) => (
                <div key={src.source}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13,
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>
                      {src.source}
                    </span>
                    <span style={{ color: BRAND_TOKENS.bodySlate }}>
                      {src.visits} ({src.share}%)
                    </span>
                  </div>
                  <Progress
                    percent={src.share}
                    showInfo={false}
                    strokeColor={src.color}
                    railColor={BRAND_TOKENS.surfaceGray}
                    size="small"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeMenu === 'customers') {
    const filteredLeads = leads.filter((lead) => {
      const matchesStatus = leadFilter === 'ALL' || lead.status === leadFilter;
      const q = searchText.trim().toLowerCase();
      const matchesQuery =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.service.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });

    const handleLeadStatusChange = (
      id: string,
      status: CustomerLead['status']
    ) => {
      setLeads((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      messageApi.success(`Status updated to ${status}`);
    };

    const handleDeleteLead = (lead: CustomerLead) => {
      setLeads((prev) => prev.filter((item) => item.id !== lead.id));
      messageApi.success(`Removed inquiry from ${lead.company}`);
    };

    const handleExportLeadsCsv = () => {
      if (filteredLeads.length === 0) {
        messageApi.warning('No inquiries match the current filter.');
        return;
      }
      const headers = [
        'ID',
        'Client',
        'Company',
        'Email',
        'Phone',
        'Service Pillar',
        'Est. Budget',
        'Status',
        'Received',
      ];
      const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
      const rows = filteredLeads.map((l) =>
        [
          l.id,
          l.name,
          l.company,
          l.email,
          l.phone,
          l.service,
          l.budget,
          l.status,
          l.receivedAt,
        ]
          .map(escapeCell)
          .join(',')
      );
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `art-media-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      messageApi.success(`Exported ${filteredLeads.length} inquiries to CSV`);
    };

    return (
      <div className="dash-view-transition dash-card" style={{ padding: 22 }}>
        {contextHolder}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div>
            <Title level={4} className="font-display" style={{ margin: 0 }}>
              Customers &amp; Contact Inquiries
            </Title>
            <Text style={{ color: BRAND_TOKENS.bodySlate, fontSize: 13 }}>
              Track incoming campaign requests from Reliance, SBI, Kalpataru, and new brands.
            </Text>
          </div>
          <div className="dash-filter-bar">
            <Input
              allowClear
              prefix={<SearchOutlined style={{ color: BRAND_TOKENS.mutedText }} />}
              placeholder="Search client, phone, or email..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 230 }}
            />
            <Select
              value={leadFilter}
              onChange={setLeadFilter}
              style={{ width: 150 }}
              options={[
                { label: 'All Statuses', value: 'ALL' },
                { label: 'New', value: 'New' },
                { label: 'Contacted', value: 'Contacted' },
                { label: 'Proposal Sent', value: 'Proposal Sent' },
                { label: 'Closed', value: 'Closed' },
              ]}
            />
            <Button icon={<DownloadOutlined />} onClick={handleExportLeadsCsv}>
              Export CSV
            </Button>
          </div>
        </div>

        <Table<CustomerLead>
          dataSource={filteredLeads}
          rowKey="id"
          pagination={{ pageSize: 6 }}
          scroll={{ x: 'max-content' }}
          columns={[
            {
              title: 'Client',
              dataIndex: 'name',
              render: (name) => (
                <div style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>
                  {name}
                </div>
              ),
            },
            { title: 'Brand / Company', dataIndex: 'company', render: (v) => <strong>{v}</strong> },
            {
              title: 'Contact',
              key: 'contact',
              render: (_, rec) => (
                <div>
                  <div>
                    <a
                      href={`tel:${rec.phone.replace(/\s+/g, '')}`}
                      style={{ fontWeight: 500, color: BRAND_TOKENS.primaryInk }}
                    >
                      {rec.phone}
                    </a>
                  </div>
                  <div style={{ fontSize: 12 }}>
                    <a
                      href={`mailto:${rec.email}`}
                      style={{ color: BRAND_TOKENS.mutedText }}
                    >
                      {rec.email}
                    </a>
                  </div>
                </div>
              ),
            },
            {
              title: 'Service Pillar',
              dataIndex: 'service',
              render: (srv) => <Tag color="geekblue">{srv}</Tag>,
            },
            { title: 'Est. Budget', dataIndex: 'budget' },
            {
              title: 'Status',
              dataIndex: 'status',
              render: (status: CustomerLead['status'], rec) => (
                <Select
                  size="small"
                  value={status}
                  onChange={(next) => handleLeadStatusChange(rec.id, next)}
                  style={{ width: 142 }}
                  options={[
                    { label: <Tag color={LEAD_STATUS_COLOR.New}>New</Tag>, value: 'New' },
                    { label: <Tag color={LEAD_STATUS_COLOR.Contacted}>Contacted</Tag>, value: 'Contacted' },
                    { label: <Tag color={LEAD_STATUS_COLOR['Proposal Sent']}>Proposal Sent</Tag>, value: 'Proposal Sent' },
                    { label: <Tag color={LEAD_STATUS_COLOR.Closed}>Closed</Tag>, value: 'Closed' },
                  ]}
                />
              ),
            },
            {
              title: 'Received',
              dataIndex: 'receivedAt',
              render: (v: string) => (
                <span style={{ color: BRAND_TOKENS.mutedText }}>{v}</span>
              ),
            },
            {
              title: '',
              key: 'delete',
              width: 52,
              align: 'right',
              render: (_, rec) => (
                <Popconfirm
                  title="Delete this inquiry?"
                  description={`Remove ${rec.name} (${rec.company}) from the list?`}
                  okText="Delete"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => handleDeleteLead(rec)}
                >
                  <Button
                    size="small"
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    aria-label={`Delete ${rec.name}`}
                  />
                </Popconfirm>
              ),
            },
          ]}
        />
      </div>
    );
  }

  if (activeMenu === 'blogs') {
    return <BlogsView authorName={profile.name} />;
  }

  if (activeMenu === 'careers') {
    return <CareersView />;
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
