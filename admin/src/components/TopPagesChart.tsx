import { Empty, Typography } from 'antd';
import { BRAND_TOKENS } from '../data/dashboardData';

export type PageViews = { path: string; views: number };

export default function TopPagesChart({ pages }: { pages: readonly PageViews[] }) {
  const top = [...pages].sort((a, b) => b.views - a.views || a.path.localeCompare(b.path)).slice(0, 5);
  if (!top.length || top[0].views <= 0) return <Empty description="No recorded visits in the last 30 days" />;
  const max = top[0].views;

  return (
    <section aria-label="Top pages by consented views">
      <Typography.Text strong>Top pages</Typography.Text>
      <ol style={{ margin: '12px 0 0', padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
        {top.map(({ path, views }) => (
          <li key={path}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 4 }}>
              <span style={{ overflowWrap: 'anywhere', color: BRAND_TOKENS.bodySlate }}>{path === '/' ? 'Homepage' : path}</span>
              <strong style={{ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums', color: BRAND_TOKENS.primaryInk }}>{views.toLocaleString('en-IN')}</strong>
            </div>
            <div aria-hidden="true" style={{ background: BRAND_TOKENS.softTint, borderRadius: 8, height: 8, overflow: 'hidden' }}>
              <div style={{ width: `${100 * views / max}%`, height: '100%', borderRadius: 8, background: `linear-gradient(90deg, ${BRAND_TOKENS.primaryBlue}, #60a5fa)` }} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
