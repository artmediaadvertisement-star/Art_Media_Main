import React, { useEffect, useState } from 'react';
import { Button, Dropdown, Grid, Segmented, Typography } from 'antd';
import {
  ArrowRightOutlined,
  BellOutlined,
  DownOutlined,
  EllipsisOutlined,
} from '@ant-design/icons';
import {
  BRAND_TOKENS,
  CHART_SERIES_BY_PERIOD,
  INVENTORY_SUMMARY,
  OVERVIEW_BY_RANGE,
  RECENT_ACTIVITIES,
  type ChartPeriodKey,
  type MenuKey,
  type TimeRangeKey,
} from '../data/dashboardData';
import TrafficAreaChart from './TrafficAreaChart';
import UserAvatar from './UserAvatar';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

interface DashboardHomeProps {
  onNavigate: (menu: MenuKey) => void;
}

const AnimatedNumber: React.FC<{ value: number; suffix?: string }> = ({
  value,
  suffix = '',
}) => {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;

    const duration = 380;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(start + diff * eased));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <>
      {display.toLocaleString('en-IN')}
      {suffix}
    </>
  );
};

const PERIOD_LABELS: Record<ChartPeriodKey, string> = {
  last_year: 'Last Year',
  last_6_months: 'Last 6 Months',
  last_30_days: 'Last 30 Days',
};

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onNavigate }) => {
  const screens = useBreakpoint();
  const isWide = Boolean(screens.xl);
  const isTabletUp = Boolean(screens.sm);

  const [timeRange, setTimeRange] = useState<TimeRangeKey>('week');
  const [chartPeriod, setChartPeriod] = useState<ChartPeriodKey>('last_year');

  const kpis = OVERVIEW_BY_RANGE[timeRange];
  const chartSeries = CHART_SERIES_BY_PERIOD[chartPeriod];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isWide ? 'minmax(0, 1.85fr) minmax(300px, 0.95fr)' : '1fr',
        gap: 24,
        alignItems: 'start',
      }}
    >
      {/* Left Main Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, minWidth: 0 }}>
        {/* Overview Performance */}
        <section className="dash-animate-up dash-delay-1">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
              marginBottom: 14,
            }}
          >
            <Title
              level={4}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 18,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
                letterSpacing: '-0.01em',
              }}
            >
              Overview performance
            </Title>

            <Segmented
              block={!isTabletUp}
              value={timeRange}
              onChange={(val) => setTimeRange(val as TimeRangeKey)}
              options={[
                { label: 'Day', value: 'day' },
                { label: 'Week', value: 'week' },
                { label: 'Month', value: 'month' },
                { label: 'Year', value: 'year' },
              ]}
              style={{
                backgroundColor: BRAND_TOKENS.surfaceGray,
                padding: 3,
                borderRadius: 10,
                width: isTabletUp ? undefined : '100%',
              }}
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: isTabletUp ? 14 : 10,
            }}
          >
            {kpis.map((kpi) => (
              <div key={kpi.id} className="dash-kpi-tile">
                <div
                  style={{
                    fontSize: isTabletUp ? 13 : 12,
                    fontWeight: 500,
                    color: BRAND_TOKENS.bodySlate,
                    marginBottom: isTabletUp ? 10 : 6,
                  }}
                >
                  {kpi.label}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 6,
                    marginBottom: isTabletUp ? 10 : 6,
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: isTabletUp ? 28 : 21,
                      fontWeight: 700,
                      color: BRAND_TOKENS.primaryInk,
                      lineHeight: 1.15,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    <AnimatedNumber value={kpi.value} suffix={kpi.suffix} />
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: 8,
                      backgroundColor: kpi.deltaPositive
                        ? BRAND_TOKENS.positiveBg
                        : BRAND_TOKENS.negativeBg,
                      color: kpi.deltaPositive
                        ? BRAND_TOKENS.positiveText
                        : BRAND_TOKENS.negativeText,
                    }}
                  >
                    {kpi.deltaLabel}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: BRAND_TOKENS.mutedText,
                  }}
                >
                  {kpi.comparison}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Website Traffic & Inquiries Chart */}
        <section className="dash-animate-up dash-delay-2">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14,
              gap: 12,
            }}
          >
            <Title
              level={4}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 18,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
                letterSpacing: '-0.01em',
              }}
            >
              Traffic &amp; Leads
            </Title>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Dropdown
                menu={{
                  selectedKeys: [chartPeriod],
                  items: [
                    { key: 'last_year', label: 'Last Year' },
                    { key: 'last_6_months', label: 'Last 6 Months' },
                    { key: 'last_30_days', label: 'Last 30 Days' },
                  ],
                  onClick: ({ key }) => setChartPeriod(key as ChartPeriodKey),
                }}
                trigger={['click']}
              >
                <Button
                  size="small"
                  style={{
                    borderRadius: 8,
                    borderColor: BRAND_TOKENS.borderSubtle,
                    color: BRAND_TOKENS.primaryInk,
                    fontWeight: 500,
                    height: 32,
                    padding: '0 12px',
                  }}
                >
                  {PERIOD_LABELS[chartPeriod]} <DownOutlined style={{ fontSize: 10 }} />
                </Button>
              </Dropdown>

              <Button
                size="small"
                icon={<EllipsisOutlined />}
                onClick={() => onNavigate('analytics')}
                title="Open full analytics"
                style={{
                  borderRadius: 8,
                  borderColor: BRAND_TOKENS.borderSubtle,
                  height: 32,
                  width: 32,
                }}
              />
            </div>
          </div>

          <div
            className="dash-card dash-card-interactive"
            style={{ padding: isTabletUp ? '22px 24px 18px' : '16px 14px 14px' }}
          >
            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  fontSize: 13,
                  color: BRAND_TOKENS.bodySlate,
                  fontWeight: 500,
                  marginBottom: 6,
                }}
              >
                Total Website Impressions
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: isTabletUp ? 32 : 25,
                  fontWeight: 800,
                  color: BRAND_TOKENS.primaryInk,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  marginBottom: 6,
                }}
              >
                {chartSeries.totalLabel}
              </div>
              <Text style={{ fontSize: 13, color: BRAND_TOKENS.mutedText }}>
                {chartSeries.totalSubtext}
              </Text>
            </div>

            <TrafficAreaChart
              points={chartSeries.points}
              periodKey={chartPeriod}
            />
          </div>
        </section>
      </div>

      {/* Right Rail Column */}
      <aside
        style={
          !isWide && isTabletUp
            ? {
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 18,
                alignItems: 'start',
              }
            : { display: 'flex', flexDirection: 'column', gap: 22 }
        }
      >
        {/* Portal Advisor Card */}
        <section className="dash-animate-up dash-delay-3">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Title
              level={5}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
              }}
            >
              Portal Advisor
            </Title>
            <button
              type="button"
              onClick={() => onNavigate('customers')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: 12.5,
                fontWeight: 600,
                color: BRAND_TOKENS.primaryBlue,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              See All <ArrowRightOutlined style={{ fontSize: 11 }} />
            </button>
          </div>

          <div
            className="dash-card dash-card-interactive"
            style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'flex-start' }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: BRAND_TOKENS.softTint,
                color: BRAND_TOKENS.primaryBlue,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                fontSize: 16,
              }}
            >
              <BellOutlined />
            </div>

            <div>
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: BRAND_TOKENS.primaryInk,
                  marginBottom: 4,
                  lineHeight: 1.35,
                }}
              >
                5 New Client Inquiries Pending
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: BRAND_TOKENS.bodySlate,
                  lineHeight: 1.5,
                  marginBottom: 12,
                }}
              >
                Reliance Retail &amp; Kalpataru Group requested Mumbai OOH availability decks.
              </div>
              <Button
                size="small"
                onClick={() => onNavigate('customers')}
                style={{
                  borderRadius: 8,
                  backgroundColor: BRAND_TOKENS.softTint,
                  borderColor: 'transparent',
                  color: BRAND_TOKENS.primaryBlue,
                  fontWeight: 600,
                  fontSize: 12.5,
                  height: 30,
                  padding: '0 12px',
                }}
              >
                Review Leads
              </Button>
            </div>
          </div>
        </section>

        {/* Content & Media Inventory */}
        <section className="dash-animate-up dash-delay-4">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Title
              level={5}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
              }}
            >
              Content &amp; Media
            </Title>
            <button
              type="button"
              onClick={() => onNavigate('blogs')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: 12.5,
                fontWeight: 600,
                color: BRAND_TOKENS.primaryBlue,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              See All <ArrowRightOutlined style={{ fontSize: 11 }} />
            </button>
          </div>

          <div className="dash-card" style={{ padding: '6px 18px' }}>
            {INVENTORY_SUMMARY.map((row, idx) => (
              <button
                key={row.label}
                type="button"
                onClick={() => onNavigate(row.targetMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '13px 0',
                  background: 'transparent',
                  border: 'none',
                  borderBottom:
                    idx < INVENTORY_SUMMARY.length - 1
                      ? `1px solid ${BRAND_TOKENS.borderSubtle}`
                      : 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'color 0.15s ease',
                }}
              >
                <span
                  style={{
                    fontSize: 13.5,
                    color: BRAND_TOKENS.bodySlate,
                    fontWeight: 500,
                  }}
                >
                  {row.label}
                </span>
                <span
                  className="font-display"
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: BRAND_TOKENS.primaryInk,
                  }}
                >
                  {row.count}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Recent Activities */}
        <section
          className="dash-animate-up dash-delay-5"
          style={
            !isWide && isTabletUp ? { gridColumn: '1 / -1' } : undefined
          }
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Title
              level={5}
              className="font-display"
              style={{
                margin: 0,
                fontSize: 16,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
              }}
            >
              Recent Activities
            </Title>
            <button
              type="button"
              onClick={() => onNavigate('analytics')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: 12.5,
                fontWeight: 600,
                color: BRAND_TOKENS.primaryBlue,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              See All <ArrowRightOutlined style={{ fontSize: 11 }} />
            </button>
          </div>

          <div className="dash-card" style={{ padding: '12px 18px' }}>
            {RECENT_ACTIVITIES.map((act) => (
              <div key={act.id} className="dash-activity-row">
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <UserAvatar seed={act.actor} size={36} />
                  <span
                    style={{
                      position: 'absolute',
                      right: -1,
                      bottom: -1,
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      backgroundColor: act.badgeColor,
                      border: '2px solid #FFFFFF',
                    }}
                  />
                </div>

                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: 13,
                      color: BRAND_TOKENS.bodySlate,
                      lineHeight: 1.35,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    <strong style={{ color: BRAND_TOKENS.primaryInk, fontWeight: 600 }}>
                      {act.actor}
                    </strong>{' '}
                    {act.action}{' '}
                    <strong style={{ color: BRAND_TOKENS.primaryInk, fontWeight: 600 }}>
                      {act.target}
                    </strong>
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: BRAND_TOKENS.mutedText,
                      marginTop: 2,
                    }}
                  >
                    {act.timeAgo}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </aside>
    </div>
  );
};

export default DashboardHome;
