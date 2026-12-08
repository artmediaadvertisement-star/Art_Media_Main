export type BlogStatus = 'DRAFT' | 'SCHEDULED' | 'PUBLISHED';

export type BlogCategory =
  | 'Outdoor (OOH)'
  | 'DOOH Insights'
  | 'Indoor Media'
  | '360° Campaigns'
  | 'Events & Activations';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Outdoor (OOH)',
  'DOOH Insights',
  'Indoor Media',
  '360° Campaigns',
  'Events & Activations',
];

export type ImageLayout = 'standard' | 'wide' | 'full';

export type BlogBlock =
  | {
      id: string;
      type: 'heading';
      level: 2 | 3;
      text: string;
    }
  | {
      id: string;
      type: 'paragraph';
      html: string;
    }
  | {
      id: string;
      type: 'image';
      url: string;
      alt: string;
      caption: string;
      layout: ImageLayout;
    }
  | {
      id: string;
      type: 'gallery';
      images: [
        { url: string; alt: string; caption: string },
        { url: string; alt: string; caption: string },
      ];
    }
  | {
      id: string;
      type: 'quote';
      text: string;
      attribution: string;
      theme: 'dark' | 'blue';
    }
  | {
      id: string;
      type: 'callout';
      metric: string;
      title: string;
      description: string;
    }
  | {
      id: string;
      type: 'cta';
      heading: string;
      subtext: string;
      buttonLabel: string;
      buttonHref: string;
    };

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  coverCaption?: string;
  category: string;
  tags: string[];
  authorName: string;
  readingTimeMin: number;
  status: BlogStatus;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  views: number;
  blocks: BlogBlock[];
  createdAt: string;
  updatedAt: string;
}

export interface UpsertBlogPayload {
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  coverCaption?: string;
  category: string;
  tags: string[];
  authorName: string;
  readingTimeMin: number;
  status: BlogStatus;
  isFeatured: boolean;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string | null;
  blocks: BlogBlock[];
}

export function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

export function calculateReadingTime(
  title: string,
  excerpt: string,
  blocks: BlogBlock[]
): number {
  const parts: string[] = [title, excerpt];
  for (const b of blocks) {
    if (b.type === 'heading') parts.push(b.text);
    else if (b.type === 'paragraph') parts.push(stripHtml(b.html));
    else if (b.type === 'quote') parts.push(b.text, b.attribution);
    else if (b.type === 'callout') parts.push(b.metric, b.title, b.description);
    else if (b.type === 'cta') parts.push(b.heading, b.subtext);
  }
  const wordCount = parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 180));
}

export function createBlockId(): string {
  return `blk_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptyBlock(type: BlogBlock['type']): BlogBlock {
  const id = createBlockId();
  switch (type) {
    case 'heading':
      return { id, type: 'heading', level: 2, text: '' };
    case 'paragraph':
      return { id, type: 'paragraph', html: '<p></p>' };
    case 'image':
      return { id, type: 'image', url: '', alt: '', caption: '', layout: 'standard' };
    case 'gallery':
      return {
        id,
        type: 'gallery',
        images: [
          { url: '', alt: '', caption: '' },
          { url: '', alt: '', caption: '' },
        ],
      };
    case 'quote':
      return {
        id,
        type: 'quote',
        text: '',
        attribution: 'Art Media Ads Strategy',
        theme: 'blue',
      };
    case 'callout':
      return {
        id,
        type: 'callout',
        metric: '3.2x Brand Recall',
        title: 'Key Campaign Takeaway',
        description: '',
      };
    case 'cta':
      return {
        id,
        type: 'cta',
        heading: 'Book a Campaign with Art Media',
        subtext:
          'Reach millions across 40+ Mumbai OOH locations, malls, and digital channels.',
        buttonLabel: 'Get a Media Plan',
        buttonHref: 'https://artmediaadvt.com/contact',
      };
  }
}
