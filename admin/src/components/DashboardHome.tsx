import { useEffect, useState } from 'react';
import { Alert, Button, Card, Col, Row, Skeleton, Statistic, Typography } from 'antd';
import type { WebsiteOverviewMetrics } from '../../../shared/types';
import type { MenuKey } from '../data/dashboardData';
import { request } from '../lib/api';

const metricCards: { key: keyof WebsiteOverviewMetrics; title: string; menu: MenuKey; link: string }[] = [
  { key: 'activeInquiries', title: 'Active campaign inquiries', menu: 'customers', link: 'Open inquiries' },
  { key: 'meetingRequests', title: 'Meeting requests to confirm', menu: 'customers', link: 'Open requests' },
  { key: 'pageViews', title: 'Consented page views · 30 days', menu: 'analytics', link: 'View analytics' },
  { key: 'openJobs', title: 'Open roles', menu: 'careers', link: 'Manage careers' },
  { key: 'newApplications', title: 'New applications', menu: 'careers', link: 'Open careers' },
  { key: 'publishedArticles', title: 'Published articles', menu: 'blogs', link: 'Manage articles' },
];

export default function DashboardHome({ onNavigate }: { onNavigate: (menu: MenuKey) => void }) {
  const [metrics, setMetrics] = useState<WebsiteOverviewMetrics | null>(null);
  const [error, setError] = useState('');
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    request<{ metrics: WebsiteOverviewMetrics }>('/api/admin/website/overview', { signal: controller.signal })
      .then(data => { if (!controller.signal.aborted) setMetrics(data.metrics); })
      .catch(() => { if (!controller.signal.aborted) setError('The website overview could not be loaded.'); });
    return () => controller.abort();
  }, [refresh]);

  function reload() {
    setError('');
    setMetrics(null);
    setRefresh(value => value + 1);
  }

  const cards = metricCards.filter(card => typeof metrics?.[card.key] === 'number');
  return (
    <section aria-labelledby="website-overview">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <Typography.Title level={4} id="website-overview" style={{ margin: 0 }}>Website overview</Typography.Title>
        <Button onClick={reload}>Refresh</Button>
      </div>
      {error && <Alert type="error" message={error} showIcon />}
      {!metrics && !error && <Skeleton active />}
      {metrics && cards.length === 0 && <Typography.Paragraph>Your role has no overview metrics.</Typography.Paragraph>}
      <Row gutter={[16, 16]}>
        {cards.map(card => (
          <Col xs={24} sm={12} xl={8} key={card.key}>
            <Card>
              <Statistic title={card.title} value={metrics?.[card.key] ?? 0} />
              <Button type="link" onClick={() => onNavigate(card.menu)} style={{ paddingInline: 0 }}>
                {card.link}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </section>
  );
}
