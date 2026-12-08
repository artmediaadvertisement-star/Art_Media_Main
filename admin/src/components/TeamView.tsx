import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Popconfirm,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import {
  CheckCircleOutlined,
  DeleteOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { BRAND_TOKENS, type TeamMember } from '../data/dashboardData';
import {
  ApiError,
  approveTeamMember,
  fetchTeamMembers,
  formatRelativeTime,
  removeTeamMember,
  updateTeamMemberRole,
  type ApiTeamMember,
} from '../lib/api';
import UserAvatar from './UserAvatar';

const { Title, Text } = Typography;

interface TeamViewProps {
  currentUserEmail: string;
}

const ROLE_OPTIONS: Array<{ label: string; value: TeamMember['role'] }> = [
  { label: 'Super Admin', value: 'Super Admin' },
  { label: 'Content Editor', value: 'Content Editor' },
  { label: 'HR Manager', value: 'HR Manager' },
  { label: 'Sales Lead', value: 'Sales Lead' },
];

export const TeamView: React.FC<TeamViewProps> = ({ currentUserEmail }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [members, setMembers] = useState<ApiTeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const list = await fetchTeamMembers();
      setMembers(list);
    } catch (err) {
      const msg =
        err instanceof ApiError
          ? err.message
          : 'Could not reach the API server. Make sure api/ is running.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const handleApprove = async (member: ApiTeamMember) => {
    setBusyId(member.id);
    try {
      const updated = await approveTeamMember(member.id);
      setMembers((prev) =>
        prev.map((m) => (m.id === member.id ? updated : m))
      );
      messageApi.success(`Approved ${member.name} — they can now sign in.`);
    } catch (err) {
      messageApi.error(
        err instanceof Error ? err.message : 'Failed to approve member.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = async (
    member: ApiTeamMember,
    role: TeamMember['role']
  ) => {
    setBusyId(member.id);
    try {
      const updated = await updateTeamMemberRole(member.id, role);
      setMembers((prev) =>
        prev.map((m) => (m.id === member.id ? updated : m))
      );
      messageApi.success(`Updated ${member.name}'s role to ${role}.`);
    } catch (err) {
      messageApi.error(
        err instanceof Error ? err.message : 'Failed to update role.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (member: ApiTeamMember) => {
    setBusyId(member.id);
    try {
      await removeTeamMember(member.id);
      setMembers((prev) => prev.filter((m) => m.id !== member.id));
      messageApi.success(`Removed ${member.name}.`);
    } catch (err) {
      messageApi.error(
        err instanceof Error ? err.message : 'Failed to remove member.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const pendingCount = members.filter((m) => m.status === 'Pending').length;

  return (
    <div className="dash-view-transition dash-card" style={{ padding: 22 }}>
      {contextHolder}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <div>
          <Title level={4} className="font-display" style={{ margin: 0 }}>
            Team &amp; Admin Access
          </Title>
          <Text style={{ color: BRAND_TOKENS.bodySlate, fontSize: 13 }}>
            Approve pending sign-up requests, assign roles, and manage PostgreSQL admin accounts.
          </Text>
        </div>

        <Space>
          {pendingCount > 0 && (
            <Tag color="gold" style={{ margin: 0, fontWeight: 600 }}>
              {pendingCount} Pending Approval
            </Tag>
          )}
          <Button
            icon={<ReloadOutlined />}
            onClick={() => void loadMembers()}
            loading={loading}
          >
            Refresh
          </Button>
        </Space>
      </div>

      {errorMsg && (
        <Alert
          type="error"
          showIcon
          message={errorMsg}
          style={{ marginBottom: 16 }}
        />
      )}

      <Table<ApiTeamMember>
        loading={loading}
        dataSource={members}
        rowKey="id"
        pagination={false}
        scroll={{ x: 'max-content' }}
        columns={[
          {
            title: 'Member',
            dataIndex: 'name',
            render: (name, rec) => (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <UserAvatar
                  seed={rec.email || name}
                  label={name}
                  src={rec.avatarUrl ?? undefined}
                  size={34}
                />
                <div>
                  <div style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>
                    {name}
                    {rec.email === currentUserEmail && (
                      <Tag color="blue" style={{ marginLeft: 8, fontSize: 11 }}>
                        You
                      </Tag>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
                    {rec.email}
                  </div>
                </div>
              </div>
            ),
          },
          {
            title: 'Role',
            dataIndex: 'role',
            render: (role: TeamMember['role'], rec) => (
              <Select
                size="small"
                value={role}
                disabled={busyId === rec.id}
                onChange={(next) => void handleRoleChange(rec, next)}
                style={{ width: 155 }}
                options={ROLE_OPTIONS}
              />
            ),
          },
          {
            title: 'Status',
            dataIndex: 'status',
            render: (st: TeamMember['status']) => (
              <Tag color={st === 'Active' ? 'green' : 'gold'}>{st}</Tag>
            ),
          },
          {
            title: 'Last Active',
            dataIndex: 'lastActiveAt',
            render: (iso: string | null) => (
              <span style={{ color: BRAND_TOKENS.mutedText, fontSize: 13 }}>
                {formatRelativeTime(iso)}
              </span>
            ),
          },
          {
            title: 'Action',
            key: 'action',
            align: 'right',
            render: (_, rec) => {
              const isSelf = rec.email === currentUserEmail;
              return (
                <Space size="small">
                  {rec.status === 'Pending' && (
                    <Button
                      size="small"
                      type="primary"
                      icon={<CheckCircleOutlined />}
                      loading={busyId === rec.id}
                      onClick={() => void handleApprove(rec)}
                    >
                      Approve
                    </Button>
                  )}
                  <Popconfirm
                    title="Remove this team member?"
                    description={`Delete ${rec.name} (${rec.email}) from admin access?`}
                    okText="Remove"
                    okButtonProps={{ danger: true }}
                    disabled={isSelf}
                    onConfirm={() => void handleDelete(rec)}
                  >
                    <Button
                      size="small"
                      danger
                      disabled={isSelf}
                      icon={<DeleteOutlined />}
                      aria-label={`Remove ${rec.name}`}
                    />
                  </Popconfirm>
                </Space>
              );
            },
          },
        ]}
      />
    </div>
  );
};

export default TeamView;
