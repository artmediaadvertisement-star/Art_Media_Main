export const gallerySchema = `
  CREATE TABLE IF NOT EXISTS gallery_images (
    id TEXT PRIMARY KEY,
    content_hash TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    image_alt TEXT NOT NULL,
    summary TEXT NOT NULL,
    category TEXT NOT NULL,
    category_label TEXT NOT NULL,
    industry TEXT NOT NULL,
    services TEXT[] NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    removed_at TIMESTAMPTZ
  );
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS award_year TEXT NOT NULL DEFAULT '';
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS award_label TEXT NOT NULL DEFAULT '';
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS source_path TEXT;
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS stored BOOLEAN NOT NULL DEFAULT TRUE;
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS has_thumbnail BOOLEAN NOT NULL DEFAULT FALSE;
  ALTER TABLE gallery_images ADD COLUMN IF NOT EXISTS placements_initialized BOOLEAN NOT NULL DEFAULT FALSE;
  CREATE TABLE IF NOT EXISTS gallery_sections (id TEXT PRIMARY KEY, group_key TEXT NOT NULL, label TEXT NOT NULL);
  ALTER TABLE gallery_sections ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;
  ALTER TABLE gallery_sections ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 1000;
  CREATE TABLE IF NOT EXISTS gallery_placements (
    section_id TEXT NOT NULL REFERENCES gallery_sections(id),
    image_id TEXT NOT NULL REFERENCES gallery_images(id) ON DELETE CASCADE,
    position_at TIMESTAMPTZ NOT NULL DEFAULT clock_timestamp(),
    is_cover BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY(section_id,image_id)
  );
  CREATE UNIQUE INDEX IF NOT EXISTS gallery_single_cover ON gallery_placements(section_id) WHERE is_cover;
  CREATE INDEX IF NOT EXISTS gallery_section_order ON gallery_placements(section_id,position_at DESC,image_id);
  CREATE TABLE IF NOT EXISTS site_image_replacements (
    source TEXT PRIMARY KEY,
    content_hash TEXT NOT NULL,
    alt TEXT,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS gallery_migrations(id TEXT PRIMARY KEY);
`;
