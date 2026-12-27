export type BlogStatus = 'DRAFT' | 'SCHEDULED' | 'PUBLISHED';

export type BlogCategory =
  | 'Outdoor (OOH)'
  | 'DOOH Insights'
  | 'Indoor Media'
  | '360� Campaigns'
  | 'Events & Activations';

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
  category: BlogCategory | string;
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

export interface WebsiteOverviewMetrics {
  activeInquiries: number | null;
  meetingRequests: number | null;
  pageViews: number | null;
  openJobs: number | null;
  newApplications: number | null;
  publishedArticles: number | null;
}

export interface WebsiteNotification {
  audience: 'staff' | 'customer' | 'meeting-confirmation';
  status: 'setup_required' | 'queued' | 'retrying' | 'accepted' | 'failed';
  sentAt: string | null;
}

export interface WebsiteCalBooking {
  id: string;
  title: string;
  start: string;
  end: string | null;
  status: string;
  attendees: { name: string; email: string; timeZone?: string }[];
  description: string;
  location: string;
  meetingUrl: string;
}

export interface WebsiteCalBookingsResponse {
  configured: boolean;
  source?: 'v2';
  bookings: WebsiteCalBooking[];
}

export interface GalleryPlacement { section: string; positionAt: string; isCover: boolean }
export interface GalleryMetadata {
  awardYear?: string;
  awardLabel?: string;
  title: string;
  imageAlt: string;
  summary: string;
  category: string;
  categoryLabel: string;
  industry: string;
  services: string[];
}

export interface GalleryImage extends GalleryMetadata {
  id: string;
  imagePath: string;
  thumbnailPath?: string;
  createdAt: string;
  removing: boolean;
  placements?: GalleryPlacement[];
  stored?: boolean;
}

export interface GallerySection {
  id: string;
  group: string;
  label: string;
  category: string;
  service: string;
  archived: boolean;
}
