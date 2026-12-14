import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Badge,
  Button,
  Calendar,
  Card,
  Col,
  Empty,
  Popconfirm,
  Row,
  Space,
  Tag,
  Typography,
} from 'antd';
import {
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExportOutlined,
  MailOutlined,
  PhoneOutlined,
  ReloadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import dayjs, { type Dayjs } from 'dayjs';
import { BRAND_TOKENS } from '../data/dashboardData';
import { ApiError, request } from '../lib/api';
import type { WebsiteCalBooking, WebsiteCalBookingsResponse } from '../../../shared/types';

const { Title, Text } = Typography;

interface MeetingEntry {
  id: string;
  kind: string;
  name: string;
  email: string;
  status: string;
  receivedAt: string;
  details: Record<string, string>;
  meetingConfirmedAt: string | null;
}

interface UnifiedMeeting {
  id: string;
  source: 'cal' | 'form';
  title: string;
  name: string;
  email: string;
  phone?: string;
  companyName?: string;
  services?: string;
  market?: string;
  notes?: string;
  meetingUrl?: string;
  start: Dayjs;
  end?: Dayjs | null;
  statusLabel: string;
  badgeStatus: 'success' | 'processing' | 'error' | 'default';
  canConfirm?: boolean;
  rawId: string;
}

const CAL_BOOKINGS_URL = 'https://app.cal.com/bookings/upcoming';

function mapCalStatus(status: string): {
  label: string;
  badge: UnifiedMeeting['badgeStatus'];
  tagColor: string;
} {
  const s = status.toLowerCase();
  if (s === 'accepted' || s === 'confirmed') {
    return { label: 'Confirmed', badge: 'success', tagColor: 'green' };
  }
  if (s === 'cancelled' || s === 'rejected') {
    return { label: 'Cancelled', badge: 'error', tagColor: 'red' };
  }
  if (s === 'pending') {
    return { label: 'Pending', badge: 'processing', tagColor: 'blue' };
  }
  return { label: status || 'Scheduled', badge: 'default', tagColor: 'default' };
}

export const MeetingsCalendarView: React.FC = () => {
  const [formMeetings, setFormMeetings] = useState<MeetingEntry[]>([]);
  const [calBookings, setCalBookings] = useState<WebsiteCalBooking[]>([]);
  const [calConfigured, setCalConfigured] = useState<boolean | null>(null);
  const [calError, setCalError] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedDate, setSelectedDate] = useState<Dayjs>(() => dayjs());
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [revision, setRevision] = useState(0);

  const reload = useCallback(() => setRevision((n) => n + 1), []);

  useEffect(() => {
    const abort = new AbortController();
    setLoading(true);
    setError('');
    setCalError('');

    const leadsPromise = request<{ records: MeetingEntry[] }>(
      '/api/admin/website/leads',
      { signal: abort.signal }
    )
      .then((data) => {
        if (abort.signal.aborted) return;
        const onlyMeetings = (data.records || []).filter(
          (item) => item.kind === 'meeting'
        );
        setFormMeetings(onlyMeetings);
      })
      .catch((err) => {
        if (!abort.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Meetings could not be loaded right now.'
          );
        }
      });

    const calPromise = request<WebsiteCalBookingsResponse>(
      '/api/admin/website/cal-bookings', { signal: abort.signal }
    )
      .then((data) => {
        if (abort.signal.aborted) return;
        setCalConfigured(data.configured);
        setCalBookings(data.bookings);
      })
      .catch((err) => {
        if (!abort.signal.aborted) {
          setCalConfigured(null);
          setCalError(
            err instanceof ApiError && err.status === 404
              ? 'The deployed API does not include the Cal.com calendar endpoint.'
              : err instanceof Error ? err.message : 'Live Cal.com bookings could not be loaded.'
          );
        }
      });

    Promise.allSettled([leadsPromise, calPromise]).finally(() => {
      if (!abort.signal.aborted) setLoading(false);
    });

    return () => abort.abort();
  }, [revision]);

  const unifiedMeetings = useMemo<UnifiedMeeting[]>(() => {
    const list: UnifiedMeeting[] = [];

    for (const b of calBookings) {
      const start = dayjs(b.start);
      if (!start.isValid()) continue;
      const attendee = b.attendees[0];
      const statusMeta = mapCalStatus(b.status);
      list.push({
        id: `cal-${b.id}`,
        rawId: b.id,
        source: 'cal',
        title: b.title || 'Consultation',
        name: attendee?.name || 'Guest',
        email: attendee?.email || '',
        notes: b.description || undefined,
        meetingUrl: b.meetingUrl || undefined,
        start,
        end: b.end ? dayjs(b.end) : null,
        statusLabel: statusMeta.label,
        badgeStatus: statusMeta.badge,
      });
    }

    for (const m of formMeetings) {
      const raw = m.details?.preferredTime;
      const preferredTime = raw && /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(raw)
        ? `${raw}+05:30`
        : raw;
      const parsed = dayjs(preferredTime || m.receivedAt);
      if (!parsed.isValid()) continue;
      const confirmed = Boolean(m.meetingConfirmedAt);
      list.push({
        id: `form-${m.id}`,
        rawId: m.id,
        source: 'form',
        title: 'Meeting request',
        name: m.name,
        email: m.email,
        phone: m.details?.phone,
        companyName: m.details?.companyName,
        services: m.details?.vertical,
        market: m.details?.cityOrMarket,
        notes: m.details?.message,
        start: parsed,
        statusLabel: confirmed ? 'Confirmed' : m.status,
        badgeStatus: confirmed
          ? 'success'
          : m.status === 'Closed'
            ? 'default'
            : 'processing',
        canConfirm: !confirmed && m.status !== 'Closed' && parsed.isAfter(dayjs()),
      });
    }

    return list.sort((a, b) => a.start.valueOf() - b.start.valueOf());
  }, [calBookings, formMeetings]);

  const meetingsByDate = useMemo(() => {
    const map = new Map<string, UnifiedMeeting[]>();
    for (const meeting of unifiedMeetings) {
      const key = meeting.start.format('YYYY-MM-DD');
      const list = map.get(key) ?? [];
      list.push(meeting);
      map.set(key, list);
    }
    return map;
  }, [unifiedMeetings]);

  const selectedKey = selectedDate.format('YYYY-MM-DD');
  const selectedMeetings = meetingsByDate.get(selectedKey) ?? [];

  const confirmedCount = unifiedMeetings.filter(
    (m) => m.badgeStatus === 'success'
  ).length;
  const pendingCount = unifiedMeetings.filter(
    (m) => m.badgeStatus === 'processing'
  ).length;

  const confirmMeeting = async (id: string) => {
    setConfirmingId(id);
    setError('');
    try {
      await request(`/api/admin/website/meetings/${id}/confirm`, {
        method: 'POST',
      });
      reload();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Could not confirm this meeting.'
      );
    } finally {
      setConfirmingId(null);
    }
  };

  const cellRender = (current: Dayjs, info: { type: string }) => {
    if (info.type !== 'date') return null;
    const key = current.format('YYYY-MM-DD');
    const dayMeetings = meetingsByDate.get(key) ?? [];
    if (!dayMeetings.length) return null;

    return (
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {dayMeetings.slice(0, 3).map((entry) => (
          <li
            key={entry.id}
            style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              fontSize: 11,
              lineHeight: '18px',
            }}
          >
            <Badge
              status={entry.badgeStatus}
              text={`${entry.start.format('h:mm A')} ${entry.name}`}
            />
          </li>
        ))}
        {dayMeetings.length > 3 && (
          <li style={{ fontSize: 11, color: BRAND_TOKENS.mutedText }}>
            +{dayMeetings.length - 3} more
          </li>
        )}
      </ul>
    );
  };

  return (
    <div className="dash-view-transition" style={{ display: 'grid', gap: 20 }}>
      {/* Header Row */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div>
          <Title
            level={4}
            className="font-display"
            style={{ margin: 0, color: BRAND_TOKENS.primaryInk }}
          >
            Scheduled Meetings
          </Title>
          <Text style={{ color: BRAND_TOKENS.mutedText, fontSize: 13 }}>
            View who booked a consultation, scheduled times, and confirmation status.
          </Text>
        </div>

        <Space wrap>
          <Tag color="blue" style={{ borderRadius: 999, padding: '3px 10px' }}>
            {pendingCount} pending
          </Tag>
          <Tag color="green" style={{ borderRadius: 999, padding: '3px 10px' }}>
            {confirmedCount} confirmed
          </Tag>
          <Button icon={<ReloadOutlined />} onClick={reload} loading={loading}>
            Refresh
          </Button>
          <Button
            type="primary"
            icon={<ExportOutlined />}
            href={CAL_BOOKINGS_URL}
            target="_blank"
            rel="noreferrer"
            style={{
              backgroundColor: BRAND_TOKENS.primaryBlue,
              borderColor: BRAND_TOKENS.primaryBlue,
            }}
          >
            Open Live Bookings
          </Button>
        </Space>
      </div>

      {calError && (
        <Alert
          type="warning"
          showIcon
          message="Cal.com bookings could not be refreshed"
          description={calError}
          style={{ borderRadius: 12 }}
        />
      )}

      {!loading && calConfigured === false && (
        <Alert
          type="info"
          showIcon
          message="Cal.com is not connected"
          description="Set CAL_API_KEY on the Railway API service to load Cal.com bookings here."
          style={{ borderRadius: 12 }}
        />
      )}

      {error && (
        <Alert
          type="error"
          showIcon
          message={error}
          style={{ borderRadius: 12 }}
        />
      )}

      {/* Calendar + Day Agenda */}
      <Row gutter={[20, 20]}>
        <Col xs={24} xl={16}>
          <Card
            className="dash-card"
            loading={loading}
            styles={{ body: { padding: 12 } }}
            style={{ borderRadius: 14 }}
          >
            <Calendar
              value={selectedDate}
              onSelect={(date) => setSelectedDate(date)}
              cellRender={cellRender}
            />
          </Card>
        </Col>

        <Col xs={24} xl={8}>
          <Card
            className="dash-card"
            title={
              <Space>
                <CalendarOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
                <span>{selectedDate.format('ddd, D MMM YYYY')}</span>
              </Space>
            }
            extra={
              <Tag style={{ borderRadius: 999 }}>
                {selectedMeetings.length}{' '}
                {selectedMeetings.length === 1 ? 'meeting' : 'meetings'}
              </Tag>
            }
            style={{ borderRadius: 14, height: '100%' }}
          >
            {selectedMeetings.length === 0 ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="No meetings scheduled on this date."
              />
            ) : (
              <div style={{ display: 'grid', gap: 14 }}>
                {selectedMeetings.map((entry) => {
                  const timeLabel = entry.end?.isValid()
                    ? `${entry.start.format('h:mm A')} – ${entry.end.format('h:mm A')}`
                    : entry.start.format('h:mm A');
                  const tagColor =
                    entry.badgeStatus === 'success'
                      ? 'green'
                      : entry.badgeStatus === 'error'
                        ? 'red'
                        : entry.badgeStatus === 'processing'
                          ? 'blue'
                          : 'default';

                  return (
                    <div
                      key={entry.id}
                      style={{
                        border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                        borderRadius: 12,
                        padding: 14,
                        backgroundColor: BRAND_TOKENS.surfaceGray,
                        display: 'grid',
                        gap: 8,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: 8,
                        }}
                      >
                        <Space size={6}>
                          <UserOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
                          <Text strong>{entry.name}</Text>
                        </Space>
                        <Tag color={tagColor} style={{ margin: 0, borderRadius: 999 }}>
                          {entry.statusLabel}
                        </Tag>
                      </div>

                      <div
                        style={{
                          fontSize: 12.5,
                          color: BRAND_TOKENS.bodySlate,
                          display: 'grid',
                          gap: 4,
                        }}
                      >
                        <span>
                          <strong>{entry.title}</strong>
                        </span>
                        <span>
                          <ClockCircleOutlined style={{ marginRight: 6 }} />
                          {timeLabel}
                        </span>
                        {entry.email && (
                          <span>
                            <MailOutlined style={{ marginRight: 6 }} />
                            {entry.email}
                          </span>
                        )}
                        {entry.phone && (
                          <span>
                            <PhoneOutlined style={{ marginRight: 6 }} />
                            {entry.phone}
                          </span>
                        )}
                        {entry.companyName && (
                          <span>
                            <strong>Company:</strong> {entry.companyName}
                          </span>
                        )}
                        {entry.services && (
                          <span>
                            <strong>Services:</strong> {entry.services}
                          </span>
                        )}
                        {entry.market && (
                          <span>
                            <strong>Market:</strong> {entry.market}
                          </span>
                        )}
                        {entry.notes && (
                          <div
                            style={{
                              marginTop: 4,
                              padding: '8px 10px',
                              borderRadius: 8,
                              backgroundColor: BRAND_TOKENS.pureCanvas,
                              border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                              color: BRAND_TOKENS.primaryInk,
                            }}
                          >
                            {entry.notes}
                          </div>
                        )}
                      </div>

                      <Space wrap size={8} style={{ marginTop: 4 }}>
                        {entry.meetingUrl && (
                          <Button
                            size="small"
                            icon={<VideoCameraOutlined />}
                            href={entry.meetingUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Join meeting
                          </Button>
                        )}
                        {entry.canConfirm && (
                          <Popconfirm
                            title="Confirm this meeting time?"
                            description={`${timeLabel} — a confirmation email will be queued.`}
                            okText="Confirm"
                            onConfirm={() => void confirmMeeting(entry.rawId)}
                          >
                            <Button
                              type="primary"
                              size="small"
                              icon={<CheckCircleOutlined />}
                              loading={confirmingId === entry.rawId}
                              style={{
                                backgroundColor: BRAND_TOKENS.primaryBlue,
                                borderColor: BRAND_TOKENS.primaryBlue,
                              }}
                            >
                              Confirm meeting
                            </Button>
                          </Popconfirm>
                        )}
                      </Space>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default MeetingsCalendarView;
