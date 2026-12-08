import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Input,
  Popconfirm,
  Segmented,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
  message,
} from 'antd';
import {
  CheckCircleOutlined,
  CopyOutlined,
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
  SearchOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { BRAND_TOKENS } from '../data/dashboardData';
import {
  createAdminBlog,
  deleteAdminBlog,
  fetchAdminBlogs,
  updateAdminBlog,
  updateAdminBlogStatus,
} from '../lib/api';
import {
  BLOG_CATEGORIES,
  createEmptyBlock,
  type BlogPost,
  type BlogStatus,
  type UpsertBlogPayload,
} from '../types/blog';
import BlogEditor from './BlogEditor';
import BlogPreviewModal from './BlogPreviewModal';

const { Title, Text } = Typography;

const FALLBACK_STORAGE_KEY = 'artmedia_blogs_fallback_v1';

const FALLBACK_POSTS: BlogPost[] = [
  {
    id: 'local-1',
    title: 'Mumbai Metro Line 3: High-Impact Transit Branding Guide 2026',
    slug: 'mumbai-metro-line-3-transit-branding-2026',
    excerpt:
      'How brands can capture high-dwell commuter attention across BKC, Worli, and Airport Metro stations.',
    coverImageUrl: '',
    coverCaption: '',
    category: 'Outdoor (OOH)',
    tags: ['Mumbai OOH', 'Metro Transit', 'DOOH'],
    authorName: 'Art Media Editorial',
    readingTimeMin: 3,
    status: 'PUBLISHED',
    isFeatured: true,
    seoTitle: 'Mumbai Metro Line 3 Transit Branding Guide | Art Media',
    seoDescription:
      'Discover high-ROI transit advertising formats along Mumbai Metro Line 3 with Art Media Ads.',
    publishedAt: '2026-12-06T10:00:00.000Z',
    views: 4820,
    blocks: [
      {
        id: 'blk-s1',
        type: 'heading',
        level: 2,
        text: 'Why Mumbai Metro Line 3 Changes Transit Reach',
      },
      {
        id: 'blk-s2',
        type: 'paragraph',
        html: '<p>With daily ridership scaling across Cuffe Parade, BKC, and Andheri SEEPZ, <strong>underground concourse branding</strong> delivers uninterrupted dwell time of 6–9 minutes per commuter.</p>',
      },
      {
        id: 'blk-s3',
        type: 'callout',
        metric: '3.2x Brand Recall',
        title: 'Measured across BKC & Western Express Corridors',
        description:
          'Campaigns pairing backlit station panels with highway gantries achieved 3.2x higher unaided brand recall in 2026.',
      },
      {
        id: 'blk-s4',
        type: 'quote',
        text: 'Transit media in Mumbai is no longer passive background — it is the fastest way to own daily commuter attention at scale.',
        attribution: 'Art Media OOH Strategy Desk',
        theme: 'blue',
      },
    ],
    createdAt: '2026-12-04T09:00:00.000Z',
    updatedAt: '2026-12-08T09:00:00.000Z',
  },
  {
    id: 'local-2',
    title: 'Integrating DOOH Hoardings with Hyperlocal Search Ads',
    slug: 'integrating-dooh-with-hyperlocal-search',
    excerpt:
      'A practical playbook for pairing Western Express Highway digital boards with Google Search.',
    coverImageUrl: '',
    coverCaption: '',
    category: '360° Campaigns',
    tags: ['DOOH', 'Search Ads'],
    authorName: 'Art Media Strategy',
    readingTimeMin: 2,
    status: 'DRAFT',
    isFeatured: false,
    seoTitle: 'DOOH + Hyperlocal Search Strategy | Art Media Ads',
    seoDescription:
      'Learn how 360-degree campaigns pair Mumbai digital hoardings with hyperlocal search ads.',
    publishedAt: null,
    views: 0,
    blocks: [
      {
        id: 'blk-s5',
        type: 'heading',
        level: 2,
        text: 'Synchronizing DOOH Dayparting with Local Search',
      },
      {
        id: 'blk-s6',
        type: 'paragraph',
        html: '<p>Combining peak-hour digital billboard bursts along the Western Express Highway with geo-fenced search ads drives measurable store footfall.</p>',
      },
    ],
    createdAt: '2026-12-02T09:00:00.000Z',
    updatedAt: '2026-12-02T09:00:00.000Z',
  },
];

const STATUS_TAG_COLOR: Record<BlogStatus, string> = {
  PUBLISHED: 'green',
  SCHEDULED: 'blue',
  DRAFT: 'default',
};

function loadFallbackPosts(): BlogPost[] {
  try {
    const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (raw) return JSON.parse(raw) as BlogPost[];
  } catch {
    // Ignore storage errors
  }
  return FALLBACK_POSTS;
}

function saveFallbackPosts(posts: BlogPost[]): void {
  try {
    localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // Ignore storage errors
  }
}

interface BlogsViewProps {
  authorName: string;
}

export const BlogsView: React.FC<BlogsViewProps> = ({ authorName }) => {
  const [messageApi, contextHolder] = message.useMessage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isNewEditor, setIsNewEditor] = useState(false);
  const [previewPost, setPreviewPost] = useState<BlogPost | null>(null);
  const [publishingPreview, setPublishingPreview] = useState(false);

  const loadPosts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchAdminBlogs();
      setPosts(data);
      setOfflineMode(false);
    } catch {
      setPosts(loadFallbackPosts());
      setOfflineMode(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesStatus = statusFilter === 'ALL' || p.status === statusFilter;
      const matchesCategory =
        categoryFilter === 'ALL' || p.category === categoryFilter;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesStatus && matchesCategory && matchesSearch;
    });
  }, [posts, searchQuery, statusFilter, categoryFilter]);

  const handleCreateNew = () => {
    const nowIso = new Date().toISOString();
    const blank: BlogPost = {
      id: `local-${Date.now()}`,
      title: '',
      slug: '',
      excerpt: '',
      coverImageUrl: '',
      coverCaption: '',
      category: 'Outdoor (OOH)',
      tags: [],
      authorName: authorName || 'Art Media Editorial',
      readingTimeMin: 1,
      status: 'DRAFT',
      isFeatured: false,
      seoTitle: '',
      seoDescription: '',
      publishedAt: null,
      views: 0,
      blocks: [createEmptyBlock('heading'), createEmptyBlock('paragraph')],
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    setIsNewEditor(true);
    setEditingPost(blank);
  };

  const handleSaveFromEditor = async (
    payload: UpsertBlogPayload
  ): Promise<BlogPost> => {
    if (offlineMode) {
      const nowIso = new Date().toISOString();
      if (isNewEditor && !posts.some((p) => p.id === editingPost?.id)) {
        const created: BlogPost = {
          ...payload,
          id: `local-${Date.now()}`,
          views: 0,
          createdAt: nowIso,
          updatedAt: nowIso,
        };
        const next = [created, ...posts];
        setPosts(next);
        saveFallbackPosts(next);
        setIsNewEditor(false);
        setEditingPost(created);
        return created;
      }
      const targetId = editingPost?.id ?? `local-${Date.now()}`;
      const existing = posts.find((p) => p.id === targetId);
      const updated: BlogPost = {
        ...payload,
        id: targetId,
        views: existing?.views ?? 0,
        createdAt: existing?.createdAt ?? nowIso,
        updatedAt: nowIso,
      };
      const next = posts.map((p) => (p.id === targetId ? updated : p));
      setPosts(next);
      saveFallbackPosts(next);
      setEditingPost(updated);
      return updated;
    }

    if (isNewEditor && editingPost?.id.startsWith('local-')) {
      const created = await createAdminBlog(payload);
      setPosts((prev) => [created, ...prev]);
      setIsNewEditor(false);
      setEditingPost(created);
      return created;
    }

    const updated = await updateAdminBlog(editingPost!.id, payload);
    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setEditingPost(updated);
    return updated;
  };

  const handleDuplicate = async (post: BlogPost) => {
    const payload: UpsertBlogPayload = {
      title: `${post.title} (Copy)`,
      slug: `${post.slug}-copy-${Date.now().toString().slice(-3)}`,
      excerpt: post.excerpt,
      coverImageUrl: post.coverImageUrl,
      coverCaption: post.coverCaption,
      category: post.category,
      tags: post.tags,
      authorName: post.authorName,
      readingTimeMin: post.readingTimeMin,
      status: 'DRAFT',
      isFeatured: false,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      publishedAt: null,
      blocks: post.blocks,
    };

    if (offlineMode) {
      const nowIso = new Date().toISOString();
      const created: BlogPost = {
        ...payload,
        id: `local-${Date.now()}`,
        views: 0,
        createdAt: nowIso,
        updatedAt: nowIso,
      };
      const next = [created, ...posts];
      setPosts(next);
      saveFallbackPosts(next);
      messageApi.success('Duplicated article as Draft');
      return;
    }

    const created = await createAdminBlog(payload);
    setPosts((prev) => [created, ...prev]);
    messageApi.success('Duplicated article as Draft');
  };

  const handleToggleStatus = async (post: BlogPost) => {
    const nextStatus: BlogStatus =
      post.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';

    if (offlineMode) {
      const next = posts.map((p) =>
        p.id === post.id
          ? {
              ...p,
              status: nextStatus,
              publishedAt:
                nextStatus === 'PUBLISHED' && !p.publishedAt
                  ? new Date().toISOString()
                  : p.publishedAt,
              updatedAt: new Date().toISOString(),
            }
          : p
      );
      setPosts(next);
      saveFallbackPosts(next);
      messageApi.success(
        nextStatus === 'PUBLISHED' ? 'Article published!' : 'Moved to Draft'
      );
      return;
    }

    const updated = await updateAdminBlogStatus(post.id, nextStatus);
    setPosts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    messageApi.success(
      nextStatus === 'PUBLISHED' ? 'Article published!' : 'Moved to Draft'
    );
  };

  const handleDelete = async (post: BlogPost) => {
    if (offlineMode) {
      const next = posts.filter((p) => p.id !== post.id);
      setPosts(next);
      saveFallbackPosts(next);
      messageApi.success(`Deleted "${post.title}"`);
      return;
    }

    await deleteAdminBlog(post.id);
    setPosts((prev) => prev.filter((p) => p.id !== post.id));
    messageApi.success(`Deleted "${post.title}"`);
  };

  if (editingPost) {
    return (
      <BlogEditor
        initialPost={editingPost}
        isNew={isNewEditor}
        onBack={() => {
          setEditingPost(null);
          void loadPosts();
        }}
        onSave={handleSaveFromEditor}
      />
    );
  }

  return (
    <div className="dash-view-transition dash-card" style={{ padding: 22 }}>
      {contextHolder}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <div>
          <Title level={4} className="font-display" style={{ margin: 0 }}>
            Blogs &amp; Editorial Content
          </Title>
          <Text style={{ color: BRAND_TOKENS.bodySlate, fontSize: 13 }}>
            Build structured block articles, preview 1:1 with artmediaadvt.com, and publish.
          </Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreateNew}>
          New Article
        </Button>
      </div>

      {offlineMode && (
        <Alert
          type="info"
          showIcon
          message="Local Draft Mode — API server offline. Changes are saved in browser storage and will sync to PostgreSQL once api/ is running."
          style={{ marginBottom: 16 }}
        />
      )}

      {/* Search + Status Pills + Category Filter */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 18,
        }}
      >
        <Segmented
          value={statusFilter}
          onChange={(val) => setStatusFilter(String(val))}
          options={[
            { label: 'All', value: 'ALL' },
            { label: 'Published', value: 'PUBLISHED' },
            { label: 'Draft', value: 'DRAFT' },
            { label: 'Scheduled', value: 'SCHEDULED' },
          ]}
          style={{
            backgroundColor: BRAND_TOKENS.surfaceGray,
            padding: 3,
            borderRadius: 10,
          }}
        />

        <div className="dash-filter-bar">
          <Input
            allowClear
            prefix={<SearchOutlined style={{ color: BRAND_TOKENS.mutedText }} />}
            placeholder="Search title or /slug..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: 220 }}
          />
          <Select
            value={categoryFilter}
            onChange={setCategoryFilter}
            style={{ width: 185 }}
            options={[
              { label: 'All Categories', value: 'ALL' },
              ...BLOG_CATEGORIES.map((c) => ({ label: c, value: c })),
            ]}
          />
        </div>
      </div>

      <Table<BlogPost>
        loading={loading}
        dataSource={filteredPosts}
        rowKey="id"
        size="middle"
        pagination={{ pageSize: 8, hideOnSinglePage: true }}
        scroll={{ x: 'max-content' }}
        columns={[
          {
            title: 'Title',
            dataIndex: 'title',
            ellipsis: true,
            render: (title, rec) => (
              <div style={{ maxWidth: 280 }}>
                <div
                  style={{
                    fontWeight: 600,
                    color: BRAND_TOKENS.primaryInk,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={title}
                >
                  {title}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    color: BRAND_TOKENS.mutedText,
                  }}
                >
                  <span
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    /{rec.slug}
                  </span>
                  {rec.isFeatured && (
                    <Tag color="gold" style={{ margin: 0, fontSize: 10.5, lineHeight: '16px' }}>
                      Featured
                    </Tag>
                  )}
                </div>
              </div>
            ),
          },
          { title: 'Category', dataIndex: 'category', width: 138 },
          {
            title: 'Status',
            dataIndex: 'status',
            width: 105,
            render: (st: BlogStatus) => (
              <Tag color={STATUS_TAG_COLOR[st]} style={{ margin: 0 }}>
                {st}
              </Tag>
            ),
          },
          {
            title: 'Views',
            dataIndex: 'views',
            align: 'right',
            width: 68,
            render: (v: number) => v.toLocaleString('en-IN'),
          },
          {
            title: 'Updated',
            dataIndex: 'updatedAt',
            width: 108,
            render: (iso: string) =>
              new Date(iso).toLocaleDateString('en-US', {
                month: 'short',
                day: '2-digit',
                year: 'numeric',
              }),
          },
          {
            title: 'Actions',
            key: 'actions',
            align: 'right',
            width: 268,
            render: (_, rec) => (
              <Space size={4} style={{ whiteSpace: 'nowrap' }}>
                <Tooltip title="Edit Blocks">
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => {
                      setIsNewEditor(false);
                      setEditingPost(rec);
                    }}
                  >
                    Edit
                  </Button>
                </Tooltip>
                <Tooltip title="1:1 Live Preview">
                  <Button
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => setPreviewPost(rec)}
                  >
                    Preview
                  </Button>
                </Tooltip>
                <Tooltip title="Duplicate">
                  <Button
                    size="small"
                    type="text"
                    icon={<CopyOutlined />}
                    onClick={() => void handleDuplicate(rec)}
                  />
                </Tooltip>
                <Tooltip
                  title={rec.status === 'PUBLISHED' ? 'Unpublish' : 'Publish'}
                >
                  <Button
                    size="small"
                    type="text"
                    icon={
                      rec.status === 'PUBLISHED' ? (
                        <StopOutlined style={{ color: '#D97706' }} />
                      ) : (
                        <CheckCircleOutlined style={{ color: '#059669' }} />
                      )
                    }
                    onClick={() => void handleToggleStatus(rec)}
                  />
                </Tooltip>
                <Popconfirm
                  title="Delete this article?"
                  description={`Permanently remove "${rec.title}"?`}
                  okText="Delete"
                  okButtonProps={{ danger: true }}
                  onConfirm={() => void handleDelete(rec)}
                >
                  <Button
                    size="small"
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    aria-label={`Delete ${rec.title}`}
                  />
                </Popconfirm>
              </Space>
            ),
          },
        ]}
      />

      {/* Row Preview Modal */}
      <BlogPreviewModal
        open={Boolean(previewPost)}
        post={previewPost}
        onClose={() => setPreviewPost(null)}
        publishing={publishingPreview}
        onPublishNow={async (p) => {
          setPublishingPreview(true);
          try {
            await handleToggleStatus(p);
            setPreviewPost(null);
          } finally {
            setPublishingPreview(false);
          }
        }}
      />
    </div>
  );
};

export default BlogsView;
