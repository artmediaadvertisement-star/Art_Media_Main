import { gallerySchema } from './gallerySchema.js';
import { intakeSchema } from './intakeSchema.js';
import bcrypt from 'bcryptjs';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set in api/.env');
}

export const pool = new Pool({
  connectionString,
});

export async function initDatabase(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Content Editor',
      status TEXT NOT NULL DEFAULT 'Pending',
      avatar_url TEXT,
      salutation TEXT NOT NULL DEFAULT 'Sir/Ma''am',
      last_active_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await pool.query(intakeSchema);
  await pool.query(gallerySchema);
  const { rows } = await pool.query<{ count: string }>(
    'SELECT COUNT(*)::text AS count FROM admin_users'
  );
  if (process.env.BOOTSTRAP_ADMIN_EMAIL && (process.env.BOOTSTRAP_ADMIN_PASSWORD?.length ?? 0) >= 16 && Number(rows[0]?.count ?? '0') === 0) {
    const defaultHash = await bcrypt.hash(process.env.BOOTSTRAP_ADMIN_PASSWORD!, 12);

    await pool.query(
      `
      INSERT INTO admin_users (name, email, password_hash, role, status, last_active_at)
      VALUES ($1, $2, $3, 'Super Admin', 'Active', NOW())
      `,
      ['Art Media Admin', process.env.BOOTSTRAP_ADMIN_EMAIL.trim().toLowerCase(), defaultHash]
    );
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS blogs (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT NOT NULL DEFAULT '',
      cover_image_url TEXT NOT NULL DEFAULT '',
      cover_caption TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Outdoor (OOH)',
      tags JSONB NOT NULL DEFAULT '[]'::jsonb,
      author_name TEXT NOT NULL DEFAULT 'Art Media Editorial',
      reading_time_min INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      is_featured BOOLEAN NOT NULL DEFAULT false,
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      published_at TIMESTAMPTZ,
      views INTEGER NOT NULL DEFAULT 0,
      blocks JSONB NOT NULL DEFAULT '[]'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  const { rows: blogCountRows } = await pool.query<{ count: string }>(
    'SELECT COUNT(*)::text AS count FROM blogs'
  );
  if (process.env.SEED_DEMO_BLOGS === 'true' && Number(blogCountRows[0]?.count ?? '0') === 0) {
    const sampleBlocks1 = [
      {
        id: 'blk-1',
        type: 'heading',
        level: 2,
        text: 'Why Mumbai Metro Line 3 Changes Transit Reach',
      },
      {
        id: 'blk-2',
        type: 'paragraph',
        html: '<p>With daily ridership scaling across Cuffe Parade, BKC, and Andheri SEEPZ, <strong>underground concourse branding</strong> delivers uninterrupted dwell time of 6–9 minutes per commuter.</p>',
      },
      {
        id: 'blk-3',
        type: 'callout',
        metric: '3.2x Brand Recall',
        title: 'Measured across BKC & Western Express Corridors',
        description:
          'Campaigns pairing backlit station panels with highway gantries achieved 3.2x higher unaided brand recall in 2026.',
      },
      {
        id: 'blk-4',
        type: 'quote',
        text: 'Transit media in Mumbai is no longer passive background — it is the fastest way to own daily commuter attention at scale.',
        attribution: 'Art Media OOH Strategy Desk',
        theme: 'blue',
      },
      {
        id: 'blk-5',
        type: 'cta',
        heading: 'Planning a Mumbai OOH Rollout?',
        subtext: 'Explore 40+ prime outdoor & metro corridors with Art Media Ads.',
        buttonLabel: 'Book a Campaign',
        buttonHref: 'https://artmediaadvt.com/contact',
      },
    ];

    const sampleBlocks2 = [
      {
        id: 'blk-21',
        type: 'heading',
        level: 2,
        text: 'Synchronizing DOOH Dayparting with Local Search',
      },
      {
        id: 'blk-22',
        type: 'paragraph',
        html: '<p>Combining peak-hour digital billboard bursts along the Western Express Highway with geo-fenced search ads drives measurable store footfall and qualified inquiries.</p>',
      },
    ];

    await pool.query(
      `
      INSERT INTO blogs (
        title, slug, excerpt, cover_image_url, cover_caption, category, tags,
        author_name, reading_time_min, status, is_featured, seo_title, seo_description,
        published_at, views, blocks
      )
      VALUES
        ($1, $2, $3, $4, $5, $6, $7::jsonb, $8, $9, 'PUBLISHED', true, $10, $11, NOW() - INTERVAL '2 days', 4820, $12::jsonb),
        ($13, $14, $15, $16, $17, $18, $19::jsonb, $20, $21, 'DRAFT', false, $22, $23, NULL, 0, $24::jsonb)
      `,
      [
        'Mumbai Metro Line 3: High-Impact Transit Branding Guide 2026',
        'mumbai-metro-line-3-transit-branding-2026',
        'How brands can capture high-dwell commuter attention across BKC, Worli, and Airport Metro stations.',
        '',
        'Metro concourse digital panels in Mumbai',
        'Outdoor (OOH)',
        JSON.stringify(['Mumbai OOH', 'Metro Transit', 'DOOH']),
        'Art Media Editorial',
        3,
        'Mumbai Metro Line 3 Transit Branding Guide | Art Media',
        'Discover high-ROI transit advertising formats along Mumbai Metro Line 3 with Art Media Ads.',
        JSON.stringify(sampleBlocks1),
        'Integrating DOOH Hoardings with Hyperlocal Search Ads',
        'integrating-dooh-with-hyperlocal-search',
        'A practical playbook for pairing Western Express Highway digital boards with Google Search.',
        '',
        '',
        '360° Campaigns',
        JSON.stringify(['DOOH', 'Search Ads', '360 Marketing']),
        'Art Media Strategy',
        2,
        'DOOH + Hyperlocal Search Strategy | Art Media Ads',
        'Learn how 360-degree campaigns pair Mumbai digital hoardings with hyperlocal search ads.',
        JSON.stringify(sampleBlocks2),
      ]
    );
  }
}
