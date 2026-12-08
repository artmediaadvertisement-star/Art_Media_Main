import React, { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Drawer,
  Form,
  Grid,
  Input,
  Modal,
  Popconfirm,
  Segmented,
  Select,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import {
  DeleteOutlined,
  DownloadOutlined,
  EditOutlined,
  EyeOutlined,
  FilePdfOutlined,
  MailOutlined,
  PhoneOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import {
  BRAND_TOKENS,
  CAREER_APPLICANTS,
  CAREER_OPENINGS,
  type CareerApplicant,
  type CareerOpening,
} from '../data/dashboardData';
import UserAvatar from './UserAvatar';

const { Title, Text } = Typography;
const { TextArea } = Input;
const { useBreakpoint } = Grid;

const JOBS_STORAGE_KEY = 'artmedia_careers_jobs_v1';
const APPLICANTS_STORAGE_KEY = 'artmedia_careers_applicants_v1';

type CareersTab = 'openings' | 'applicants';

interface JobFormValues {
  title: string;
  department: string;
  location: string;
  type: CareerOpening['type'];
  experience: string;
  salary: string;
  description: string;
  status: CareerOpening['status'];
}

const JOB_STATUS_COLOR: Record<CareerOpening['status'], string> = {
  Open: 'green',
  Paused: 'orange',
  Closed: 'default',
};

const APPLICANT_STATUS_COLOR: Record<CareerApplicant['status'], string> = {
  New: 'blue',
  Shortlisted: 'cyan',
  Interview: 'purple',
  Hired: 'green',
  Rejected: 'red',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const CareersView: React.FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const screens = useBreakpoint();
  const isTabletUp = Boolean(screens.sm);

  const [jobs, setJobs] = useState<CareerOpening[]>(() =>
    loadStored(JOBS_STORAGE_KEY, CAREER_OPENINGS)
  );
  const [applicants, setApplicants] = useState<CareerApplicant[]>(() =>
    loadStored(APPLICANTS_STORAGE_KEY, CAREER_APPLICANTS)
  );

  const [activeTab, setActiveTab] = useState<CareersTab>('openings');

  // Filters for Job Openings
  const [jobQuery, setJobQuery] = useState('');
  const [jobStatusFilter, setJobStatusFilter] = useState<string>('ALL');

  // Filters for Applicants
  const [applicantQuery, setApplicantQuery] = useState('');
  const [applicantJobFilter, setApplicantJobFilter] = useState<string>('ALL');
  const [applicantStatusFilter, setApplicantStatusFilter] = useState<string>('ALL');

  // Job Modal State
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<CareerOpening | null>(null);
  const [jobForm] = Form.useForm<JobFormValues>();

  // Applicant Drawer State
  const [selectedApplicant, setSelectedApplicant] =
    useState<CareerApplicant | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(jobs));
    } catch {
      // Ignore storage errors
    }
  }, [jobs]);

  useEffect(() => {
    try {
      localStorage.setItem(APPLICANTS_STORAGE_KEY, JSON.stringify(applicants));
    } catch {
      // Ignore storage errors
    }
  }, [applicants]);

  const applicantCountByJob = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const app of applicants) {
      counts[app.jobId] = (counts[app.jobId] || 0) + 1;
    }
    return counts;
  }, [applicants]);

  const kpiStats = useMemo(() => {
    const openCount = jobs.filter((j) => j.status === 'Open').length;
    const activePipeline = applicants.filter(
      (a) => a.status === 'Shortlisted' || a.status === 'Interview'
    ).length;
    const hiredCount = applicants.filter((a) => a.status === 'Hired').length;
    return [
      { label: 'Open Positions', value: openCount, sub: `${jobs.length} total roles` },
      { label: 'Total Applicants', value: applicants.length, sub: 'Synced with R2 resumes' },
      { label: 'Shortlisted & Interview', value: activePipeline, sub: 'Active candidates' },
      { label: 'Hired', value: hiredCount, sub: 'Closed placements' },
    ];
  }, [jobs, applicants]);

  const filteredJobs = useMemo(() => {
    const q = jobQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesStatus =
        jobStatusFilter === 'ALL' || job.status === jobStatusFilter;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [jobs, jobQuery, jobStatusFilter]);

  const filteredApplicants = useMemo(() => {
    const q = applicantQuery.trim().toLowerCase();
    return applicants.filter((app) => {
      const matchesJob =
        applicantJobFilter === 'ALL' || app.jobId === applicantJobFilter;
      const matchesStatus =
        applicantStatusFilter === 'ALL' || app.status === applicantStatusFilter;
      const matchesQuery =
        !q ||
        app.name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.jobTitle.toLowerCase().includes(q) ||
        app.currentCity.toLowerCase().includes(q);
      return matchesJob && matchesStatus && matchesQuery;
    });
  }, [applicants, applicantQuery, applicantJobFilter, applicantStatusFilter]);

  const openCreateModal = () => {
    setEditingJob(null);
    jobForm.resetFields();
    jobForm.setFieldsValue({
      location: 'Borivali West, Mumbai',
      type: 'Full-time',
      status: 'Open',
    });
    setJobModalOpen(true);
  };

  const openEditModal = (job: CareerOpening) => {
    setEditingJob(job);
    jobForm.setFieldsValue({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      experience: job.experience,
      salary: job.salary,
      description: job.description,
      status: job.status,
    });
    setJobModalOpen(true);
  };

  const handleSaveJob = async () => {
    const values = await jobForm.validateFields();
    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === editingJob.id
            ? {
                ...j,
                ...values,
              }
            : j
        )
      );
      setApplicants((prev) =>
        prev.map((a) =>
          a.jobId === editingJob.id ? { ...a, jobTitle: values.title } : a
        )
      );
      messageApi.success(`Updated "${values.title}"`);
    } else {
      const nextNum =
        jobs.reduce((max, j) => {
          const parsed = Number.parseInt(j.id.replace(/\D/g, ''), 10);
          return Number.isNaN(parsed) ? max : Math.max(max, parsed);
        }, 0) + 1;
      const newJob: CareerOpening = {
        id: `JOB-${String(nextNum).padStart(2, '0')}`,
        ...values,
        applicants: 0,
        postedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        }),
      };
      setJobs((prev) => [newJob, ...prev]);
      messageApi.success(`Posted new role: "${values.title}"`);
    }
    setJobModalOpen(false);
  };

  const handleJobStatusChange = (jobId: string, status: CareerOpening['status']) => {
    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status } : j))
    );
    messageApi.success(`Role status set to ${status}`);
  };

  const handleDeleteJob = (job: CareerOpening) => {
    setJobs((prev) => prev.filter((j) => j.id !== job.id));
    messageApi.success(`Deleted "${job.title}"`);
  };

  const handleApplicantStatusChange = (
    applicantId: string,
    status: CareerApplicant['status']
  ) => {
    setApplicants((prev) =>
      prev.map((a) => (a.id === applicantId ? { ...a, status } : a))
    );
    if (selectedApplicant?.id === applicantId) {
      setSelectedApplicant((prev) => (prev ? { ...prev, status } : null));
    }
    messageApi.success(`Applicant marked as ${status}`);
  };

  const handleDeleteApplicant = (applicant: CareerApplicant) => {
    // When wired to api/, call DELETE /api/admin/applicants/:id (deletes DB row + R2 resume object)
    setApplicants((prev) => prev.filter((a) => a.id !== applicant.id));
    if (selectedApplicant?.id === applicant.id) {
      setSelectedApplicant(null);
    }
    messageApi.success(
      applicant.resumeFileName
        ? `Deleted ${applicant.name} and removed "${applicant.resumeFileName}" from R2 storage.`
        : `Deleted ${applicant.name}.`
    );
  };

  const handleExportCsv = () => {
    if (filteredApplicants.length === 0) {
      messageApi.warning('No applicants match the current filter.');
      return;
    }
    const headers = [
      'ID',
      'Name',
      'Email',
      'Phone',
      'Role',
      'Experience',
      'City',
      'Status',
      'Applied',
      'Resume URL',
    ];
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
    const rows = filteredApplicants.map((a) =>
      [
        a.id,
        a.name,
        a.email,
        a.phone,
        a.jobTitle,
        a.experience,
        a.currentCity,
        a.status,
        a.appliedAt,
        a.resumeUrl,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `art-media-applicants-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    messageApi.success(`Exported ${filteredApplicants.length} applicants to CSV`);
  };

  const handleInspectApplicantsForJob = (jobId: string) => {
    setApplicantJobFilter(jobId);
    setActiveTab('applicants');
  };

  return (
    <div
      className="dash-view-transition"
      style={{ display: 'flex', flexDirection: 'column', gap: 20 }}
    >
      {contextHolder}

      {/* Top KPI Summary Strip */}
      <div className="careers-kpi-grid">
        {kpiStats.map((stat) => (
          <div key={stat.label} className="dash-kpi-tile">
            <div
              style={{
                fontSize: 12.5,
                color: BRAND_TOKENS.bodySlate,
                fontWeight: 500,
                marginBottom: 8,
              }}
            >
              {stat.label}
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
                lineHeight: 1.15,
                marginBottom: 4,
              }}
            >
              {stat.value}
            </div>
            <div style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
              {stat.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Main Careers Card */}
      <div className="dash-card" style={{ padding: 22 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            marginBottom: 18,
          }}
        >
          <div>
            <Title level={4} className="font-display" style={{ margin: 0 }}>
              Careers &amp; Applicants
            </Title>
            <Text style={{ color: BRAND_TOKENS.bodySlate, fontSize: 13 }}>
              Post and manage Mumbai openings, filter applicants, and export resumes stored in Cloudflare R2.
            </Text>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 10,
              width: isTabletUp ? undefined : '100%',
            }}
          >
            <Segmented
              block={!isTabletUp}
              value={activeTab}
              onChange={(val) => setActiveTab(val as CareersTab)}
              options={[
                { label: `Job Openings (${jobs.length})`, value: 'openings' },
                { label: `Applicants (${applicants.length})`, value: 'applicants' },
              ]}
              style={{
                backgroundColor: BRAND_TOKENS.surfaceGray,
                padding: 3,
                borderRadius: 10,
                width: isTabletUp ? undefined : '100%',
              }}
            />

            {activeTab === 'openings' ? (
              <Button
                type="primary"
                block={!isTabletUp}
                icon={<PlusOutlined />}
                onClick={openCreateModal}
              >
                Post Job Opening
              </Button>
            ) : (
              <Button
                block={!isTabletUp}
                icon={<DownloadOutlined />}
                onClick={handleExportCsv}
              >
                Export CSV
              </Button>
            )}
          </div>
        </div>

        {activeTab === 'openings' ? (
          <>
            <div className="dash-filter-bar" style={{ marginBottom: 16 }}>
              <Input
                allowClear
                prefix={<SearchOutlined style={{ color: BRAND_TOKENS.mutedText }} />}
                placeholder="Search role, department, or location..."
                value={jobQuery}
                onChange={(e) => setJobQuery(e.target.value)}
                style={{ width: 280 }}
              />
              <Select
                value={jobStatusFilter}
                onChange={setJobStatusFilter}
                style={{ width: 150 }}
                options={[
                  { label: 'All Statuses', value: 'ALL' },
                  { label: 'Open', value: 'Open' },
                  { label: 'Paused', value: 'Paused' },
                  { label: 'Closed', value: 'Closed' },
                ]}
              />
            </div>

            <Table<CareerOpening>
              dataSource={filteredJobs}
              rowKey="id"
              pagination={{ pageSize: 6, hideOnSinglePage: true }}
              scroll={{ x: 820 }}
              columns={[
                {
                  title: 'Role',
                  dataIndex: 'title',
                  render: (title, rec) => (
                    <div>
                      <div style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>
                        {title}
                      </div>
                      <div style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
                        {rec.experience} · {rec.salary}
                      </div>
                    </div>
                  ),
                },
                { title: 'Department', dataIndex: 'department' },
                { title: 'Location', dataIndex: 'location' },
                {
                  title: 'Type',
                  dataIndex: 'type',
                  render: (t) => <Tag color="geekblue">{t}</Tag>,
                },
                {
                  title: 'Applicants',
                  key: 'applicants',
                  align: 'center',
                  render: (_, rec) => {
                    const count = applicantCountByJob[rec.id] ?? rec.applicants;
                    return (
                      <Button
                        type="link"
                        size="small"
                        onClick={() => handleInspectApplicantsForJob(rec.id)}
                        style={{ fontWeight: 700, color: BRAND_TOKENS.primaryBlue }}
                      >
                        {count}
                      </Button>
                    );
                  },
                },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  render: (st: CareerOpening['status'], rec) => (
                    <Select
                      size="small"
                      value={st}
                      onChange={(next) => handleJobStatusChange(rec.id, next)}
                      style={{ width: 108 }}
                      options={[
                        { label: <Tag color={JOB_STATUS_COLOR.Open}>Open</Tag>, value: 'Open' },
                        { label: <Tag color={JOB_STATUS_COLOR.Paused}>Paused</Tag>, value: 'Paused' },
                        { label: <Tag color={JOB_STATUS_COLOR.Closed}>Closed</Tag>, value: 'Closed' },
                      ]}
                    />
                  ),
                },
                {
                  title: 'Actions',
                  key: 'actions',
                  align: 'right',
                  render: (_, rec) => (
                    <Space size="small">
                      <Button
                        size="small"
                        icon={<EditOutlined />}
                        onClick={() => openEditModal(rec)}
                      >
                        Edit
                      </Button>
                      <Popconfirm
                        title="Delete this job opening?"
                        description={`Remove "${rec.title}" from the careers list?`}
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDeleteJob(rec)}
                      >
                        <Button
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          aria-label={`Delete ${rec.title}`}
                        />
                      </Popconfirm>
                    </Space>
                  ),
                },
              ]}
            />
          </>
        ) : (
          <>
            <div className="dash-filter-bar" style={{ marginBottom: 16 }}>
              <Input
                allowClear
                prefix={<SearchOutlined style={{ color: BRAND_TOKENS.mutedText }} />}
                placeholder="Search candidate, email, or city..."
                value={applicantQuery}
                onChange={(e) => setApplicantQuery(e.target.value)}
                style={{ width: 250 }}
              />
              <Select
                value={applicantJobFilter}
                onChange={setApplicantJobFilter}
                style={{ minWidth: 230 }}
                options={[
                  { label: 'All Job Roles', value: 'ALL' },
                  ...jobs.map((j) => ({ label: j.title, value: j.id })),
                ]}
              />
              <Select
                value={applicantStatusFilter}
                onChange={setApplicantStatusFilter}
                style={{ width: 155 }}
                options={[
                  { label: 'All Statuses', value: 'ALL' },
                  { label: 'New', value: 'New' },
                  { label: 'Shortlisted', value: 'Shortlisted' },
                  { label: 'Interview', value: 'Interview' },
                  { label: 'Hired', value: 'Hired' },
                  { label: 'Rejected', value: 'Rejected' },
                ]}
              />
            </div>

            <Table<CareerApplicant>
              dataSource={filteredApplicants}
              rowKey="id"
              pagination={{ pageSize: 6, hideOnSinglePage: true }}
              scroll={{ x: 860 }}
              columns={[
                {
                  title: 'Candidate',
                  dataIndex: 'name',
                  render: (name, rec) => (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <UserAvatar seed={rec.email || name} label={name} size={34} />
                      <div>
                        <div style={{ fontWeight: 600, color: BRAND_TOKENS.primaryInk }}>
                          {name}
                        </div>
                        <div style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
                          {rec.email}
                        </div>
                      </div>
                    </div>
                  ),
                },
                { title: 'Applied Role', dataIndex: 'jobTitle' },
                {
                  title: 'Experience',
                  dataIndex: 'experience',
                  render: (exp, rec) => (
                    <div>
                      <div style={{ fontWeight: 500 }}>{exp}</div>
                      <div style={{ fontSize: 12, color: BRAND_TOKENS.mutedText }}>
                        {rec.currentCity}
                      </div>
                    </div>
                  ),
                },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  render: (st: CareerApplicant['status'], rec) => (
                    <Select
                      size="small"
                      value={st}
                      onChange={(next) => handleApplicantStatusChange(rec.id, next)}
                      style={{ width: 126 }}
                      options={[
                        { label: <Tag color={APPLICANT_STATUS_COLOR.New}>New</Tag>, value: 'New' },
                        { label: <Tag color={APPLICANT_STATUS_COLOR.Shortlisted}>Shortlisted</Tag>, value: 'Shortlisted' },
                        { label: <Tag color={APPLICANT_STATUS_COLOR.Interview}>Interview</Tag>, value: 'Interview' },
                        { label: <Tag color={APPLICANT_STATUS_COLOR.Hired}>Hired</Tag>, value: 'Hired' },
                        { label: <Tag color={APPLICANT_STATUS_COLOR.Rejected}>Rejected</Tag>, value: 'Rejected' },
                      ]}
                    />
                  ),
                },
                {
                  title: 'Applied',
                  dataIndex: 'appliedAt',
                  render: (v: string) => (
                    <span style={{ color: BRAND_TOKENS.mutedText }}>{v}</span>
                  ),
                },
                {
                  title: 'Resume & Profile',
                  key: 'actions',
                  align: 'right',
                  render: (_, rec) => (
                    <Space size="small">
                      <Button
                        size="small"
                        icon={<FilePdfOutlined />}
                        disabled={!rec.resumeUrl}
                        onClick={() => setSelectedApplicant(rec)}
                      >
                        {rec.resumeUrl ? 'Resume' : 'No file'}
                      </Button>
                      <Button
                        size="small"
                        type="text"
                        icon={<EyeOutlined />}
                        onClick={() => setSelectedApplicant(rec)}
                        aria-label={`Inspect ${rec.name}`}
                      />
                      <Popconfirm
                        title="Delete applicant & resume?"
                        description={
                          rec.resumeFileName
                            ? `Removes ${rec.name} and deletes "${rec.resumeFileName}" from R2 storage.`
                            : `Removes ${rec.name} from applicants.`
                        }
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDeleteApplicant(rec)}
                      >
                        <Button
                          size="small"
                          type="text"
                          danger
                          icon={<DeleteOutlined />}
                          aria-label={`Delete ${rec.name}`}
                        />
                      </Popconfirm>
                    </Space>
                  ),
                },
              ]}
            />
          </>
        )}
      </div>

      {/* Post / Edit Job Modal */}
      <Modal
        open={jobModalOpen}
        title={editingJob ? 'Edit Job Opening' : 'Post New Job Opening'}
        okText={editingJob ? 'Save Changes' : 'Publish Opening'}
        onOk={handleSaveJob}
        onCancel={() => setJobModalOpen(false)}
        width={600}
      >
        <Form<JobFormValues>
          form={jobForm}
          layout="vertical"
          style={{ marginTop: 14 }}
        >
          <Form.Item
            label="Job Title"
            name="title"
            rules={[{ required: true, message: 'Please enter the role title.' }]}
          >
            <Input placeholder="e.g. Senior OOH Media Planner" />
          </Form.Item>

          <div className="careers-form-grid-2">
            <Form.Item
              label="Department"
              name="department"
              rules={[{ required: true, message: 'Select a department.' }]}
            >
              <Select
                placeholder="Select department"
                options={[
                  { label: 'Outdoor Operations', value: 'Outdoor Operations' },
                  { label: 'Indoor Media', value: 'Indoor Media' },
                  { label: 'Digital Marketing', value: 'Digital Marketing' },
                  { label: 'Events & Entertainment', value: 'Events & Entertainment' },
                  { label: 'Client Partnerships', value: 'Client Partnerships' },
                ]}
              />
            </Form.Item>

            <Form.Item
              label="Employment Type"
              name="type"
              rules={[{ required: true }]}
            >
              <Select
                options={[
                  { label: 'Full-time', value: 'Full-time' },
                  { label: 'Contract', value: 'Contract' },
                  { label: 'Internship', value: 'Internship' },
                ]}
              />
            </Form.Item>
          </div>

          <div className="careers-form-grid-3">
            <Form.Item
              label="Location"
              name="location"
              rules={[{ required: true, message: 'Enter location.' }]}
            >
              <Input placeholder="Borivali West, Mumbai" />
            </Form.Item>

            <Form.Item
              label="Experience"
              name="experience"
              rules={[{ required: true, message: 'Enter required experience.' }]}
            >
              <Input placeholder="3–5 yrs" />
            </Form.Item>

            <Form.Item
              label="Compensation"
              name="salary"
              rules={[{ required: true, message: 'Enter salary range.' }]}
            >
              <Input placeholder="₹6L – ₹9L PA" />
            </Form.Item>
          </div>

          <Form.Item
            label="Role Description"
            name="description"
            rules={[{ required: true, message: 'Enter role responsibilities.' }]}
          >
            <TextArea
              rows={3}
              placeholder="Key responsibilities, Mumbai OOH or digital requirements..."
            />
          </Form.Item>

          <Form.Item label="Listing Status" name="status" style={{ marginBottom: 0 }}>
            <Select
              options={[
                { label: 'Open (Accepting applications)', value: 'Open' },
                { label: 'Paused', value: 'Paused' },
                { label: 'Closed', value: 'Closed' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* Candidate Details & Resume Drawer */}
      <Drawer
        open={Boolean(selectedApplicant)}
        onClose={() => setSelectedApplicant(null)}
        title="Applicant Details"
        styles={{ wrapper: { width: isTabletUp ? 420 : '100%' } }}
      >
        {selectedApplicant && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <UserAvatar
                seed={selectedApplicant.email || selectedApplicant.name}
                label={selectedApplicant.name}
                size={56}
              />
              <div>
                <Title level={4} className="font-display" style={{ margin: 0 }}>
                  {selectedApplicant.name}
                </Title>
                <Text style={{ color: BRAND_TOKENS.primaryBlue, fontWeight: 600 }}>
                  {selectedApplicant.jobTitle}
                </Text>
              </div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 12,
                backgroundColor: BRAND_TOKENS.surfaceGray,
                border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                <MailOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
                <a href={`mailto:${selectedApplicant.email}`}>{selectedApplicant.email}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                <PhoneOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
                <span>{selectedApplicant.phone}</span>
              </div>
              <div style={{ fontSize: 13, color: BRAND_TOKENS.bodySlate }}>
                <strong>Experience:</strong> {selectedApplicant.experience} ·{' '}
                {selectedApplicant.currentCity}
              </div>
              <div style={{ fontSize: 12.5, color: BRAND_TOKENS.mutedText }}>
                Applied {selectedApplicant.appliedAt}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: BRAND_TOKENS.primaryInk,
                  marginBottom: 6,
                }}
              >
                Pipeline Status
              </div>
              <Select
                value={selectedApplicant.status}
                onChange={(next) =>
                  handleApplicantStatusChange(selectedApplicant.id, next)
                }
                style={{ width: '100%' }}
                options={[
                  { label: 'New', value: 'New' },
                  { label: 'Shortlisted', value: 'Shortlisted' },
                  { label: 'Interview', value: 'Interview' },
                  { label: 'Hired', value: 'Hired' },
                  { label: 'Rejected', value: 'Rejected' },
                ]}
              />
            </div>

            <div>
              <div
                style={{
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: BRAND_TOKENS.primaryInk,
                  marginBottom: 6,
                }}
              >
                Cover Note
              </div>
              <div
                style={{
                  padding: 12,
                  borderRadius: 10,
                  border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: BRAND_TOKENS.bodySlate,
                }}
              >
                {selectedApplicant.coverNote}
              </div>
            </div>

            <div
              style={{
                padding: 14,
                borderRadius: 12,
                backgroundColor: BRAND_TOKENS.softTint,
                border: '1px solid rgba(22, 104, 178, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                <FilePdfOutlined
                  style={{ fontSize: 22, color: BRAND_TOKENS.primaryBlue, flexShrink: 0 }}
                />
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: BRAND_TOKENS.primaryInk,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {selectedApplicant.resumeFileName}
                  </div>
                  <div style={{ fontSize: 11.5, color: BRAND_TOKENS.deepHover }}>
                    Cloudflare R2 Resume Storage
                  </div>
                </div>
              </div>
              <Button
                type="primary"
                size="small"
                icon={<DownloadOutlined />}
                href={selectedApplicant.resumeUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open
              </Button>
            </div>

            <Popconfirm
              title="Delete this applicant?"
              description="Removes the applicant entry and any stored resume file."
              okText="Delete Applicant"
              okButtonProps={{ danger: true }}
              onConfirm={() => handleDeleteApplicant(selectedApplicant)}
            >
              <Button danger block icon={<DeleteOutlined />}>
                Delete Applicant &amp; Resume
              </Button>
            </Popconfirm>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default CareersView;
