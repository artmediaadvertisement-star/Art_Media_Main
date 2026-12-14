import { useEffect, useState, type ReactNode } from 'react';
import { Alert, Button, Grid, Skeleton, Typography } from 'antd';
import { ArrowRightOutlined, BellOutlined, EllipsisOutlined } from '@ant-design/icons';
import type { WebsiteOverviewMetrics } from '../../../shared/types';
import { BRAND_TOKENS, type MenuKey } from '../data/dashboardData';
import { request } from '../lib/api';
import TopPagesChart, { type PageViews } from './TopPagesChart';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const metricCards = [
  { key: 'activeInquiries', title: 'Active campaign inquiries', menu: 'customers', link: 'Open inquiries' },
  { key: 'meetingRequests', title: 'Confirmed meetings', menu: 'meetings', link: 'Open calendar' },
  { key: 'pageViews', title: 'Consented page views', menu: 'analytics', link: 'View analytics' },
  { key: 'openJobs', title: 'Open roles', menu: 'careers', link: 'Manage careers' },
  { key: 'newApplications', title: 'New applications', menu: 'careers', link: 'Open careers' },
  { key: 'publishedArticles', title: 'Published articles', menu: 'blogs', link: 'Manage articles' },
] satisfies { key: keyof WebsiteOverviewMetrics; title: string; menu: MenuKey; link: string }[];

const heading = { margin: 0, color: BRAND_TOKENS.primaryInk };
const sectionHeader = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 14 };

function RailSection({ title, onOpen, children }: { title: string; onOpen: () => void; children: ReactNode }) {
  return (
    <section className="dash-animate-up dash-delay-3">
      <div style={sectionHeader}>
        <Title level={5} className="font-display" style={heading}>{title}</Title>
        <Button type="link" size="small" onClick={onOpen} icon={<ArrowRightOutlined />} iconPlacement="end">See all</Button>
      </div>
      {children}
    </section>
  );
}

function RailRow({ label, value }: { label: string; value: number | null }) {
  if (value === null) return null;
  return (
    <div className="dash-activity-row" style={{ justifyContent: 'space-between' }}>
      <Text>{label}</Text><Text strong>{value.toLocaleString('en-IN')}</Text>
    </div>
  );
}

export default function DashboardHome({ onNavigate }: { onNavigate: (menu: MenuKey) => void }) {
  const screens = useBreakpoint();
  const wide = Boolean(screens.xl);
  const tablet = Boolean(screens.sm);
  const [metrics, setMetrics] = useState<WebsiteOverviewMetrics | null>(null);
  const [confirmedMeetings, setConfirmedMeetings] = useState<number | null>(null);
  const [pages, setPages] = useState<PageViews[] | null>(null);
  const [error, setError] = useState('');
  const [chartError, setChartError] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    async function load() {
      try {
        const { metrics: result } = await request<{ metrics: WebsiteOverviewMetrics }>('/api/admin/website/overview', options);
        if (controller.signal.aborted) return;
        setMetrics(result);
        if (typeof result.meetingRequests === 'number') {
          request<{ configured: boolean; bookings: Array<{ status?: string }> }>(
            '/api/admin/website/cal-bookings',
            options
          )
            .then((cal) => {
              if (controller.signal.aborted || !cal.configured) return;
              const activeCount = (cal.bookings || []).filter((b) => {
                const s = String(b.status || '').toLowerCase();
                return s === 'accepted' || s === 'confirmed';
              }).length;
              setConfirmedMeetings(activeCount);
            })
            .catch(() => undefined);
        }
        if (typeof result.pageViews !== 'number') return;
        try {
          const data = await request<{ pages: PageViews[] }>('/api/admin/website/analytics', options);
          if (!controller.signal.aborted) setPages(data.pages);
        } catch {
          if (!controller.signal.aborted) setChartError('Page traffic could not be loaded.');
        }
      } catch {
        if (!controller.signal.aborted) setError('The website overview could not be loaded.');
      }
    }
    void load();
    return () => controller.abort();
  }, [refresh]);

  function reload() {
    setError('');
    setChartError('');
    setMetrics(null);
    setConfirmedMeetings(null);
    setPages(null);
    setRefresh(value => value + 1);
  }

  const cards = metricCards.filter(card => typeof metrics?.[card.key] === 'number');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: wide ? 'minmax(0, 1.85fr) minmax(300px, .95fr)' : 'minmax(0, 1fr)', gap: 24, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 22, minWidth: 0 }}>
        <section className="dash-animate-up dash-delay-1" aria-labelledby="website-overview">
          <div style={sectionHeader}>
            <Title level={4} id="website-overview" className="font-display" style={heading}>Overview performance</Title>
            <Button size="small" onClick={reload} loading={!metrics && !error}>Refresh</Button>
          </div>
          {error && <Alert type="error" message={error} showIcon />}
          {!metrics && !error && <div className="dash-card" style={{ padding: 18 }}><Skeleton active /></div>}
          {metrics && cards.length === 0 && <Text type="secondary">Your role has no overview metrics.</Text>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: tablet ? 14 : 10 }}>
            {cards.map(card => (
              <div key={card.key} className="dash-kpi-tile">
                <Text style={{ color: BRAND_TOKENS.bodySlate }}>{card.title}</Text>
                <div className="font-display" style={{ fontSize: tablet ? 28 : 22, fontWeight: 700, lineHeight: 1.2, margin: '9px 0', color: BRAND_TOKENS.primaryInk }}>
                  {(card.key === 'meetingRequests' && confirmedMeetings !== null
                    ? confirmedMeetings
                    : metrics?.[card.key]
                  )?.toLocaleString('en-IN')}
                </div>
                {card.key === 'pageViews' && <Text type="secondary" style={{ display: 'block', fontSize: 12 }}>Last 30 days</Text>}
                <Button type="link" size="small" style={{ paddingInline: 0 }} onClick={() => onNavigate(card.menu)}>{card.link}</Button>
              </div>
            ))}
          </div>
        </section>

        {typeof metrics?.pageViews === 'number' && (
          <section className="dash-animate-up dash-delay-2" aria-labelledby="overview-traffic">
            <div style={sectionHeader}>
              <Title level={4} id="overview-traffic" className="font-display" style={heading}>Website traffic</Title>
              <Button size="small" icon={<EllipsisOutlined />} aria-label="Open full analytics" onClick={() => onNavigate('analytics')} />
            </div>
            <div className="dash-card dash-card-interactive" style={{ padding: tablet ? '22px 24px 18px' : 14 }}>
              <Text type="secondary">Consented page views · last 30 days</Text>
              <div className="font-display" style={{ fontSize: tablet ? 32 : 25, fontWeight: 800, color: BRAND_TOKENS.primaryInk, marginBottom: 14 }}>
                {metrics.pageViews.toLocaleString('en-IN')}
              </div>
              {chartError ? <Alert type="error" message={chartError} showIcon /> : pages ? <TopPagesChart pages={pages} /> : <Skeleton active paragraph={{ rows: 4 }} />}
            </div>
          </section>
        )}
      </div>

      {metrics && cards.length > 0 && (
        <aside aria-label="Overview shortcuts" style={{ display: 'grid', gridTemplateColumns: !wide && tablet ? 'repeat(2, minmax(0, 1fr))' : 'minmax(0, 1fr)', gap: 22 }}>
          {(metrics.activeInquiries !== null || metrics.meetingRequests !== null) && (
            <RailSection title="Portal Advisor" onOpen={() => onNavigate('customers')}>
              <div className="dash-card dash-card-interactive" style={{ padding: 18, display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                <span style={{ display: 'grid', placeItems: 'center', flex: '0 0 36px', height: 36, borderRadius: 10, backgroundColor: BRAND_TOKENS.softTint, color: BRAND_TOKENS.primaryBlue }}><BellOutlined /></span>
                <div>
                  <Text strong>Campaign follow-up</Text>
                  <RailRow label="Active inquiries" value={metrics.activeInquiries} />
                  <RailRow
                    label="Confirmed meetings"
                    value={confirmedMeetings !== null ? confirmedMeetings : metrics.meetingRequests}
                  />
                  <Button size="small" onClick={() => onNavigate('customers')}>Review leads</Button>
                </div>
              </div>
            </RailSection>
          )}
          {metrics.publishedArticles !== null && (
            <RailSection title="Content & Media" onOpen={() => onNavigate('blogs')}>
              <div className="dash-card" style={{ padding: '6px 18px' }}>
                <RailRow label="Published articles" value={metrics.publishedArticles} />
              </div>
            </RailSection>
          )}
          {(metrics.openJobs !== null || metrics.newApplications !== null) && (
            <RailSection title="Hiring activity" onOpen={() => onNavigate('careers')}>
              <div className="dash-card" style={{ padding: '6px 18px' }}>
                <RailRow label="Open roles" value={metrics.openJobs} />
                <RailRow label="New applications" value={metrics.newApplications} />
              </div>
            </RailSection>
          )}
        </aside>
      )}
    </div>
  );
}
