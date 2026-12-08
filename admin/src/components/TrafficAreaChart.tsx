import React, { useMemo, useState } from 'react';
import { Grid } from 'antd';
import { BRAND_TOKENS, type ChartPoint } from '../data/dashboardData';

const { useBreakpoint } = Grid;

interface TrafficAreaChartProps {
  points: ChartPoint[];
  periodKey: string;
}

const VIEWBOX_WIDTH = 720;
const VIEWBOX_HEIGHT = 230;
const PADDING = { top: 28, right: 20, bottom: 32, left: 42 };

export const TrafficAreaChart: React.FC<TrafficAreaChartProps> = ({
  points,
  periodKey,
}) => {
  const screens = useBreakpoint();
  const isTabletUp = Boolean(screens.sm);
  const defaultIndex = Math.max(0, points.length - 4);
  const [hoveredIndex, setHoveredIndex] = useState<number>(defaultIndex);

  const safeIndex = Math.min(hoveredIndex, Math.max(0, points.length - 1));
  const activePoint = points[safeIndex];

  const { coords, linePath, areaPath, yTicks } = useMemo(() => {
    const innerWidth = VIEWBOX_WIDTH - PADDING.left - PADDING.right;
    const innerHeight = VIEWBOX_HEIGHT - PADDING.top - PADDING.bottom;
    const maxVal = 420;
    const minVal = 0;

    const computed = points.map((pt, idx) => {
      const x =
        points.length === 1
          ? PADDING.left + innerWidth / 2
          : PADDING.left + (idx / (points.length - 1)) * innerWidth;
      const ratio = (pt.value - minVal) / (maxVal - minVal);
      const y = PADDING.top + innerHeight * (1 - ratio);
      return { x, y, pt };
    });

    const line = computed
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');

    const baselineY = PADDING.top + innerHeight;
    const first = computed[0];
    const last = computed[computed.length - 1];
    const area = first
      ? `${line} L ${last.x.toFixed(1)} ${baselineY.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY.toFixed(1)} Z`
      : '';

    const ticks = [0, 100, 200, 300, 400].map((val) => ({
      val,
      y: PADDING.top + innerHeight * (1 - val / maxVal),
    }));

    return { coords: computed, linePath: line, areaPath: area, yTicks: ticks };
  }, [points]);

  const activeCoord = coords[safeIndex];
  const tooltipAlignRight =
    activeCoord && activeCoord.x > VIEWBOX_WIDTH * 0.72;

  return (
    <div style={{ position: 'relative', width: '100%', userSelect: 'none' }}>
      {/* Mobile Inline Active Point Strip (prevents overlapping chart curve on narrow phones) */}
      {!isTabletUp && activePoint && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            padding: '8px 12px',
            marginBottom: 8,
            borderRadius: 10,
            backgroundColor: BRAND_TOKENS.surfaceGray,
            border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: BRAND_TOKENS.mutedText, fontWeight: 500 }}>
              {activePoint.fullDate}
            </div>
            <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: BRAND_TOKENS.primaryInk }}>
              {activePoint.value}K views ·{' '}
              <span style={{ color: BRAND_TOKENS.primaryBlue }}>{activePoint.leads} leads</span>
            </div>
          </div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: 999,
              backgroundColor: activePoint.positive
                ? BRAND_TOKENS.positiveBg
                : BRAND_TOKENS.negativeBg,
              color: activePoint.positive
                ? BRAND_TOKENS.positiveText
                : BRAND_TOKENS.negativeText,
            }}
          >
            {activePoint.growthPct}
          </span>
        </div>
      )}

      {/* Floating Tooltip Card on Tablet & Desktop */}
      {isTabletUp && activePoint && activeCoord && (
        <div
          style={{
            position: 'absolute',
            top: 4,
            left: tooltipAlignRight
              ? undefined
              : `${Math.min(72, Math.max(8, (activeCoord.x / VIEWBOX_WIDTH) * 100 - 11))}%`,
            right: tooltipAlignRight ? '4%' : undefined,
            backgroundColor: BRAND_TOKENS.pureCanvas,
            border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
            borderRadius: 12,
            padding: '10px 14px',
            boxShadow: '0 10px 26px rgba(10, 10, 10, 0.08)',
            zIndex: 4,
            pointerEvents: 'none',
            transition: 'left 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
            minWidth: 162,
          }}
        >
          <div
            style={{
              fontSize: 11.5,
              color: BRAND_TOKENS.mutedText,
              marginBottom: 4,
              fontWeight: 500,
            }}
          >
            {activePoint.fullDate}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              className="font-display"
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: BRAND_TOKENS.primaryInk,
              }}
            >
              {activePoint.value}K views
            </span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 7px',
                borderRadius: 999,
                backgroundColor: activePoint.positive
                  ? BRAND_TOKENS.positiveBg
                  : BRAND_TOKENS.negativeBg,
                color: activePoint.positive
                  ? BRAND_TOKENS.positiveText
                  : BRAND_TOKENS.negativeText,
              }}
            >
              {activePoint.growthPct}
            </span>
          </div>
          <div
            style={{
              fontSize: 11,
              color: BRAND_TOKENS.primaryBlue,
              fontWeight: 600,
              marginTop: 2,
            }}
          >
            {activePoint.leads} qualified leads
          </div>
        </div>
      )}

      <svg
        key={periodKey}
        viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
        style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
      >
        <defs>
          {/* Vertical hatch stripe fill matching the reference screenshot */}
          <pattern
            id="artMediaHatch"
            width="5"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="10"
              stroke="#1668B2"
              strokeOpacity="0.16"
              strokeWidth="1.5"
            />
          </pattern>
          <linearGradient id="artMediaWash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1668B2" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#1668B2" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal dashed gridlines & Y-axis labels */}
        {yTicks.map((t) => (
          <g key={t.val}>
            <line
              x1={PADDING.left}
              y1={t.y}
              x2={VIEWBOX_WIDTH - PADDING.right}
              y2={t.y}
              stroke="#F0F2F5"
              strokeWidth="1"
            />
            <text
              x={PADDING.left - 10}
              y={t.y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#9CA3AF"
            >
              {t.val === 0 ? '0' : `${t.val}k`}
            </text>
          </g>
        ))}

        {/* Shaded & Vertical-Striped Area */}
        <path
          d={areaPath}
          fill="url(#artMediaWash)"
          className="chart-area-animated"
        />
        <path
          d={areaPath}
          fill="url(#artMediaHatch)"
          className="chart-area-animated"
        />

        {/* Trend Line */}
        <path
          d={linePath}
          fill="none"
          stroke={BRAND_TOKENS.primaryInk}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-line-animated"
        />

        {/* Active Vertical Marker Line + Highlight Dot */}
        {activeCoord && (
          <g>
            <line
              x1={activeCoord.x}
              y1={activeCoord.y}
              x2={activeCoord.x}
              y2={VIEWBOX_HEIGHT - PADDING.bottom}
              stroke={BRAND_TOKENS.primaryBlue}
              strokeWidth="1.75"
              strokeDasharray="3 3"
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r="7.5"
              fill={BRAND_TOKENS.primaryBlue}
              fillOpacity="0.16"
            />
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r="4.5"
              fill={BRAND_TOKENS.pureCanvas}
              stroke={BRAND_TOKENS.primaryBlue}
              strokeWidth="2.5"
            />
          </g>
        )}

        {/* X-Axis Labels + Invisible Hover Hit Zones */}
        {coords.map((c, idx) => {
          const isActive = idx === safeIndex;
          const hitWidth =
            coords.length > 1
              ? (VIEWBOX_WIDTH - PADDING.left - PADDING.right) / coords.length
              : 80;
          return (
            <g key={c.pt.label}>
              <text
                x={c.x}
                y={VIEWBOX_HEIGHT - 8}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight={isActive ? '600' : '400'}
                fill={isActive ? BRAND_TOKENS.primaryBlue : '#9CA3AF'}
              >
                {c.pt.label}
              </text>
              <rect
                x={c.x - hitWidth / 2}
                y={PADDING.top}
                width={hitWidth}
                height={VIEWBOX_HEIGHT - PADDING.top - PADDING.bottom + 18}
                fill="transparent"
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onClick={() => setHoveredIndex(idx)}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default TrafficAreaChart;
