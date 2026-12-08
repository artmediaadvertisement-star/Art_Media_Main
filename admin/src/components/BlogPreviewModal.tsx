import React, { useMemo, useState } from 'react';
import { Button, Modal, Segmented, Space, Tag, Typography, message } from 'antd';
import {
  CheckCircleOutlined,
  CopyOutlined,
  DesktopOutlined,
  LinkOutlined,
  MobileOutlined,
  ShareAltOutlined,
} from '@ant-design/icons';
import { BRAND_TOKENS } from '../data/dashboardData';
import type { BlogPost } from '../types/blog';

const { Text } = Typography;

interface BlogPreviewModalProps {
  open: boolean;
  post: BlogPost | null;
  onClose: () => void;
  onPublishNow?: (post: BlogPost) => Promise<void> | void;
  publishing?: boolean;
}

export const BlogPreviewModal: React.FC<BlogPreviewModalProps> = ({
  open,
  post,
  onClose,
  onPublishNow,
  publishing = false,
}) => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [messageApi, contextHolder] = message.useMessage();

  const tocItems = useMemo(() => {
    if (!post) return [];
    return post.blocks
      .filter((b): b is Extract<typeof b, { type: 'heading' }> => b.type === 'heading' && Boolean(b.text.trim()))
      .map((b) => ({ id: b.id, level: b.level, text: b.text }));
  }, [post]);

  if (!post) return null;

  const articleUrl = `https://artmediaadvt.com/blogs/${post.slug || 'draft'}`;
  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      messageApi.success(`${label} copied to clipboard`);
    } catch {
      messageApi.info(text);
    }
  };

  const shareToX = (text: string) => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `${text} — ${articleUrl}`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareToLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      articleUrl
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      `${post.title} — ${articleUrl}`
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isMobile = viewport === 'mobile';

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width="min(1040px, 96vw)"
      centered
      styles={{ body: { padding: 0, maxHeight: '82vh', overflowY: 'auto' } }}
      title={
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingRight: 28,
          }}
        >
          <Space size="small" wrap>
            <span style={{ fontWeight: 700, fontSize: 15 }}>
              1:1 Live Article Preview
            </span>
            <Tag
              color={
                post.status === 'PUBLISHED'
                  ? 'green'
                  : post.status === 'SCHEDULED'
                    ? 'blue'
                    : 'default'
              }
            >
              {post.status}
            </Tag>
          </Space>

          <Space size="small" wrap>
            <Segmented
              size="small"
              value={viewport}
              onChange={(val) => setViewport(val as 'desktop' | 'mobile')}
              options={[
                { label: 'Desktop', value: 'desktop', icon: <DesktopOutlined /> },
                { label: 'Mobile', value: 'mobile', icon: <MobileOutlined /> },
              ]}
            />
            {post.status !== 'PUBLISHED' && onPublishNow && (
              <Button
                type="primary"
                size="small"
                loading={publishing}
                icon={<CheckCircleOutlined />}
                onClick={() => void onPublishNow(post)}
              >
                Publish Now
              </Button>
            )}
          </Space>
        </div>
      }
    >
      {contextHolder}
      <div
        style={{
          backgroundColor: BRAND_TOKENS.surfaceGray,
          padding: isMobile ? '20px 12px' : '32px 24px',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <article
          style={{
            width: '100%',
            maxWidth: isMobile ? 390 : 760,
            backgroundColor: BRAND_TOKENS.pureCanvas,
            border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
            borderRadius: isMobile ? 22 : 16,
            padding: isMobile ? '24px 18px 32px' : '44px 48px 52px',
            boxShadow: '0 12px 36px rgba(10, 10, 10, 0.06)',
            transition: 'max-width 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Breadcrumb */}
          <div
            style={{
              fontSize: 12,
              color: BRAND_TOKENS.mutedText,
              marginBottom: 14,
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
            }}
          >
            <span>Home</span>
            <span>/</span>
            <span>Blogs</span>
            <span>/</span>
            <span style={{ color: BRAND_TOKENS.primaryBlue, fontWeight: 600 }}>
              {post.category}
            </span>
          </div>

          {/* Category + Featured Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                backgroundColor: BRAND_TOKENS.softTint,
                color: BRAND_TOKENS.primaryBlue,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              {post.category}
            </span>
            {post.isFeatured && (
              <Tag color="gold" style={{ margin: 0 }}>
                Featured
              </Tag>
            )}
          </div>

          {/* Syne Headline */}
          <h1
            className="font-syne"
            style={{
              margin: '0 0 14px 0',
              fontSize: isMobile ? 26 : 38,
              lineHeight: 1.15,
              fontWeight: 800,
              color: BRAND_TOKENS.primaryInk,
              letterSpacing: '-0.025em',
            }}
          >
            {post.title || 'Untitled Article'}
          </h1>

          {post.excerpt && (
            <p
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: isMobile ? 15 : 18,
                lineHeight: 1.55,
                color: BRAND_TOKENS.bodySlate,
                margin: '0 0 20px 0',
              }}
            >
              {post.excerpt}
            </p>
          )}

          {/* Meta Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 12,
              paddingBottom: 20,
              marginBottom: 24,
              borderBottom: `1px solid ${BRAND_TOKENS.borderSubtle}`,
              fontSize: 13,
              color: BRAND_TOKENS.mutedText,
            }}
          >
            <strong style={{ color: BRAND_TOKENS.primaryInk }}>
              {post.authorName || 'Art Media Editorial'}
            </strong>
            <span>·</span>
            <span>{formattedDate}</span>
            <span>·</span>
            <span style={{ color: BRAND_TOKENS.primaryBlue, fontWeight: 600 }}>
              ~{post.readingTimeMin} min read
            </span>
          </div>

          {/* Cover Image */}
          {post.coverImageUrl && (
            <figure style={{ margin: '0 0 28px 0' }}>
              <img
                src={post.coverImageUrl}
                alt={post.title}
                style={{
                  width: '100%',
                  maxHeight: isMobile ? 220 : 400,
                  objectFit: 'cover',
                  borderRadius: 12,
                  display: 'block',
                }}
              />
              {post.coverCaption && (
                <figcaption
                  style={{
                    fontSize: 12.5,
                    color: BRAND_TOKENS.mutedText,
                    marginTop: 8,
                    textAlign: 'center',
                  }}
                >
                  {post.coverCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Auto-Generated Table of Contents */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Table of contents"
              style={{
                padding: '16px 18px',
                borderRadius: 12,
                backgroundColor: BRAND_TOKENS.surfaceGray,
                border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: BRAND_TOKENS.primaryBlue,
                  marginBottom: 8,
                }}
              >
                In this article
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, listStyle: 'disc' }}>
                {tocItems.map((item) => (
                  <li
                    key={item.id}
                    style={{
                      marginLeft: item.level === 3 ? 14 : 0,
                      marginBottom: 4,
                      fontSize: 13.5,
                    }}
                  >
                    <a
                      href={`#preview-${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(`preview-${item.id}`)
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      style={{ color: BRAND_TOKENS.primaryInk, fontWeight: 500 }}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Structured Content Blocks */}
          <div>
            {post.blocks.map((block) => {
              if (block.type === 'heading') {
                const TagName = block.level === 2 ? 'h2' : 'h3';
                return (
                  <TagName
                    key={block.id}
                    id={`preview-${block.id}`}
                    className="font-syne"
                    style={{
                      fontSize:
                        block.level === 2
                          ? isMobile
                            ? 21
                            : 26
                          : isMobile
                            ? 18
                            : 20,
                      fontWeight: 700,
                      color: BRAND_TOKENS.primaryInk,
                      margin: '28px 0 12px',
                      lineHeight: 1.25,
                    }}
                  >
                    {block.text}
                  </TagName>
                );
              }

              if (block.type === 'paragraph') {
                return (
                  <div
                    key={block.id}
                    className="blog-preview-prose"
                    dangerouslySetInnerHTML={{ __html: block.html }}
                  />
                );
              }

              if (block.type === 'image') {
                if (!block.url) return null;
                return (
                  <figure
                    key={block.id}
                    style={{
                      margin:
                        block.layout === 'full' && !isMobile
                          ? '26px -32px'
                          : block.layout === 'wide' && !isMobile
                            ? '26px -14px'
                            : '24px 0',
                    }}
                  >
                    <img
                      src={block.url}
                      alt={block.alt || post.title}
                      style={{
                        width: '100%',
                        borderRadius: block.layout === 'full' ? 8 : 12,
                        display: 'block',
                        objectFit: 'cover',
                      }}
                    />
                    {block.caption && (
                      <figcaption
                        style={{
                          fontSize: 12.5,
                          color: BRAND_TOKENS.mutedText,
                          marginTop: 8,
                          textAlign: 'center',
                        }}
                      >
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              if (block.type === 'gallery') {
                return (
                  <div
                    key={block.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                      gap: 14,
                      margin: '24px 0',
                    }}
                  >
                    {block.images.map((img, idx) =>
                      img.url ? (
                        <figure key={idx} style={{ margin: 0 }}>
                          <img
                            src={img.url}
                            alt={img.alt || `Gallery image ${idx + 1}`}
                            style={{
                              width: '100%',
                              height: 210,
                              objectFit: 'cover',
                              borderRadius: 10,
                              display: 'block',
                            }}
                          />
                          {img.caption && (
                            <figcaption
                              style={{
                                fontSize: 12,
                                color: BRAND_TOKENS.mutedText,
                                marginTop: 6,
                              }}
                            >
                              {img.caption}
                            </figcaption>
                          )}
                        </figure>
                      ) : null
                    )}
                  </div>
                );
              }

              if (block.type === 'quote') {
                const isBlue = block.theme === 'blue';
                return (
                  <blockquote
                    key={block.id}
                    style={{
                      margin: '26px 0',
                      padding: isMobile ? '20px 18px' : '24px 26px',
                      borderRadius: 14,
                      backgroundColor: isBlue
                        ? BRAND_TOKENS.primaryBlue
                        : BRAND_TOKENS.primaryInk,
                      color: '#FFFFFF',
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "'Instrument Serif', Georgia, serif",
                        fontStyle: 'italic',
                        fontSize: isMobile ? 20 : 24,
                        lineHeight: 1.4,
                        margin: '0 0 14px 0',
                        color: '#FFFFFF',
                      }}
                    >
                      “{block.text || 'Shareable editorial highlight'}”
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                      }}
                    >
                      <span style={{ fontSize: 12.5, opacity: 0.85, fontWeight: 600 }}>
                        — {block.attribution || 'Art Media Ads'}
                      </span>
                      <Space size="small">
                        <Button
                          size="small"
                          icon={<ShareAltOutlined />}
                          onClick={() => shareToX(block.text)}
                          style={{
                            backgroundColor: 'rgba(255,255,255,0.16)',
                            borderColor: 'transparent',
                            color: '#FFFFFF',
                            fontSize: 12,
                          }}
                        >
                          Share on X
                        </Button>
                        <Button
                          size="small"
                          icon={<CopyOutlined />}
                          onClick={() => void handleCopy(`"${block.text}"`, 'Quote')}
                          style={{
                            backgroundColor: 'rgba(255,255,255,0.16)',
                            borderColor: 'transparent',
                            color: '#FFFFFF',
                            fontSize: 12,
                          }}
                        >
                          Copy
                        </Button>
                      </Space>
                    </div>
                  </blockquote>
                );
              }

              if (block.type === 'callout') {
                return (
                  <div
                    key={block.id}
                    style={{
                      margin: '24px 0',
                      padding: '18px 20px',
                      borderRadius: 12,
                      backgroundColor: BRAND_TOKENS.softTint,
                      borderLeft: `4px solid ${BRAND_TOKENS.primaryBlue}`,
                    }}
                  >
                    {block.metric && (
                      <div
                        className="font-syne"
                        style={{
                          fontSize: isMobile ? 22 : 26,
                          fontWeight: 800,
                          color: BRAND_TOKENS.primaryBlue,
                          marginBottom: 4,
                        }}
                      >
                        {block.metric}
                      </div>
                    )}
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 15,
                        color: BRAND_TOKENS.primaryInk,
                        marginBottom: 4,
                      }}
                    >
                      {block.title}
                    </div>
                    {block.description && (
                      <Text style={{ fontSize: 14, color: BRAND_TOKENS.bodySlate }}>
                        {block.description}
                      </Text>
                    )}
                  </div>
                );
              }

              if (block.type === 'cta') {
                return (
                  <div
                    key={block.id}
                    style={{
                      margin: '28px 0',
                      padding: isMobile ? '20px 18px' : '24px 26px',
                      borderRadius: 14,
                      backgroundColor: BRAND_TOKENS.darkAccent,
                      color: '#FFFFFF',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                    }}
                  >
                    <div style={{ maxWidth: 440 }}>
                      <div
                        className="font-syne"
                        style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}
                      >
                        {block.heading}
                      </div>
                      <div style={{ fontSize: 13.5, color: '#D1D5DB' }}>
                        {block.subtext}
                      </div>
                    </div>
                    <Button
                      type="primary"
                      href={block.buttonHref}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        backgroundColor: BRAND_TOKENS.primaryBlue,
                        borderColor: BRAND_TOKENS.primaryBlue,
                        fontWeight: 600,
                        height: 40,
                        borderRadius: 999,
                        padding: '0 20px',
                      }}
                    >
                      {block.buttonLabel}
                    </Button>
                  </div>
                );
              }

              return null;
            })}
          </div>

          {/* Tags & Social Share Bar */}
          <div
            style={{
              marginTop: 32,
              paddingTop: 20,
              borderTop: `1px solid ${BRAND_TOKENS.borderSubtle}`,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {post.tags.map((tag) => (
                <Tag key={tag} color="blue" style={{ margin: 0 }}>
                  #{tag}
                </Tag>
              ))}
            </div>

            <Space size="small" wrap>
              <Text style={{ fontSize: 12.5, color: BRAND_TOKENS.mutedText }}>
                Share:
              </Text>
              <Button size="small" onClick={shareToLinkedIn}>
                LinkedIn
              </Button>
              <Button size="small" onClick={() => shareToX(post.title)}>
                X
              </Button>
              <Button size="small" onClick={shareToWhatsApp}>
                WhatsApp
              </Button>
              <Button
                size="small"
                icon={<LinkOutlined />}
                onClick={() => void handleCopy(articleUrl, 'Article URL')}
              >
                Copy Link
              </Button>
            </Space>
          </div>
        </article>
      </div>
    </Modal>
  );
};

export default BlogPreviewModal;
