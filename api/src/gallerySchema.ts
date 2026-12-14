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
`;
