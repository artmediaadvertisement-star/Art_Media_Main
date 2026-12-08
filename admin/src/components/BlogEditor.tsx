import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  Button,
  Collapse,
  DatePicker,
  Grid,
  Input,
  Segmented,
  Select,
  Space,
  Switch,
  Tag,
  Tooltip,
  Typography,
  Upload,
  message,
} from 'antd';
import type { UploadProps } from 'antd';
import {
  ArrowDownOutlined,
  ArrowLeftOutlined,
  ArrowUpOutlined,
  BoldOutlined,
  CheckCircleOutlined,
  CloudUploadOutlined,
  CopyOutlined,
  DeleteOutlined,
  EyeOutlined,
  FileImageOutlined,
  FontSizeOutlined,
  HolderOutlined,
  ItalicOutlined,
  LinkOutlined,
  OrderedListOutlined,
  PictureOutlined,
  PlusOutlined,
  SaveOutlined,
  StarOutlined,
  ThunderboltOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { BRAND_TOKENS } from '../data/dashboardData';
import { uploadAdminMedia } from '../lib/api';
import {
  BLOG_CATEGORIES,
  calculateReadingTime,
  createBlockId,
  createEmptyBlock,
  sanitizeSlug,
  type BlogBlock,
  type BlogPost,
  type BlogStatus,
  type ImageLayout,
  type UpsertBlogPayload,
} from '../types/blog';
import BlogPreviewModal from './BlogPreviewModal';

const { Text } = Typography;
const { TextArea } = Input;
const { useBreakpoint } = Grid;

interface BlogEditorProps {
  initialPost: BlogPost;
  isNew: boolean;
  onBack: () => void;
  onSave: (
    payload: UpsertBlogPayload,
    options?: { silent?: boolean }
  ) => Promise<BlogPost>;
}

const BLOCK_TYPE_BUTTONS: Array<{
  type: BlogBlock['type'];
  label: string;
  icon: React.ReactNode;
}> = [
  { type: 'heading', label: 'Heading', icon: <FontSizeOutlined /> },
  { type: 'paragraph', label: 'Paragraph', icon: <BoldOutlined /> },
  { type: 'image', label: 'Image', icon: <PictureOutlined /> },
  { type: 'gallery', label: '2-Col Gallery', icon: <FileImageOutlined /> },
  { type: 'quote', label: 'Highlight Quote', icon: <StarOutlined /> },
  { type: 'callout', label: 'Metric Callout', icon: <ThunderboltOutlined /> },
  { type: 'cta', label: 'Campaign CTA', icon: <LinkOutlined /> },
];

/* Rich-text paragraph editor using contentEditable without cursor reset on controlled updates */
const RichParagraphEditor: React.FC<{
  html: string;
  onChange: (nextHtml: string) => void;
}> = ({ html, onChange }) => {
  const editorRef = useRef<HTMLDivElement | null>(null);
  const lastHtmlRef = useRef<string>(html);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== html) {
      editorRef.current.innerHTML = html;
      lastHtmlRef.current = html;
    }
  }, [html]);

  const runCommand = (cmd: string, value?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, value);
    if (editorRef.current) {
      const updated = editorRef.current.innerHTML;
      lastHtmlRef.current = updated;
      onChange(updated);
    }
  };

  const handleInsertLink = () => {
    const url = window.prompt('Enter URL (https://...)');
    if (url) {
      runCommand('createLink', url);
    }
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 4,
          paddingBottom: 8,
          marginBottom: 8,
          borderBottom: `1px solid ${BRAND_TOKENS.borderSubtle}`,
        }}
      >
        <Tooltip title="Bold">
          <Button
            size="small"
            type="text"
            icon={<BoldOutlined />}
            onMouseDown={(e) => {
              e.preventDefault();
              runCommand('bold');
            }}
          />
        </Tooltip>
        <Tooltip title="Italic">
          <Button
            size="small"
            type="text"
            icon={<ItalicOutlined />}
            onMouseDown={(e) => {
              e.preventDefault();
              runCommand('italic');
            }}
          />
        </Tooltip>
        <Tooltip title="Insert Link">
          <Button
            size="small"
            type="text"
            icon={<LinkOutlined />}
            onMouseDown={(e) => {
              e.preventDefault();
              handleInsertLink();
            }}
          />
        </Tooltip>
        <Tooltip title="Bullet List">
          <Button
            size="small"
            type="text"
            icon={<UnorderedListOutlined />}
            onMouseDown={(e) => {
              e.preventDefault();
              runCommand('insertUnorderedList');
            }}
          />
        </Tooltip>
        <Tooltip title="Numbered List">
          <Button
            size="small"
            type="text"
            icon={<OrderedListOutlined />}
            onMouseDown={(e) => {
              e.preventDefault();
              runCommand('insertOrderedList');
            }}
          />
        </Tooltip>
      </div>

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={() => {
          if (editorRef.current) {
            const next = editorRef.current.innerHTML;
            lastHtmlRef.current = next;
            onChange(next);
          }
        }}
        className="blog-preview-prose"
        style={{
          minHeight: 74,
          outline: 'none',
          padding: '4px 2px',
          fontSize: 15,
          lineHeight: 1.7,
          color: BRAND_TOKENS.primaryInk,
        }}
      />
    </div>
  );
};

interface SortableBlockProps {
  block: BlogBlock;
  index: number;
  total: number;
  onUpdate: (updated: BlogBlock) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onDuplicate: (index: number) => void;
  onDelete: (index: number) => void;
  onUploadImage: (file: File) => Promise<string>;
}

const BLOCK_LABELS: Record<BlogBlock['type'], string> = {
  heading: 'Heading',
  paragraph: 'Paragraph',
  image: 'Image',
  gallery: '2-Column Gallery',
  quote: 'Shareable Highlight',
  callout: 'Key Takeaway / Stat',
  cta: 'Campaign CTA',
};

const SortableBlockCard: React.FC<SortableBlockProps> = ({
  block,
  index,
  total,
  onUpdate,
  onMove,
  onDuplicate,
  onDelete,
  onUploadImage,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
    zIndex: isDragging ? 10 : undefined,
  };

  const makeUploadProps = (onUploaded: (url: string) => void): UploadProps => ({
    accept: 'image/*',
    showUploadList: false,
    beforeUpload: (file) => {
      void onUploadImage(file).then(onUploaded);
      return false;
    },
  });

  return (
    <div ref={setNodeRef} style={style} className="blog-block-card">
      {/* Block Header: Drag Handle + Type Pill + Hover Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          marginBottom: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            aria-label="Drag to reorder"
            {...attributes}
            {...listeners}
            style={{
              cursor: 'grab',
              border: 'none',
              background: BRAND_TOKENS.surfaceGray,
              borderRadius: 6,
              padding: '4px 6px',
              color: BRAND_TOKENS.mutedText,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <HolderOutlined />
          </button>
          <Tag
            color="blue"
            style={{
              margin: 0,
              fontSize: 11,
              fontWeight: 600,
              borderRadius: 6,
            }}
          >
            {BLOCK_LABELS[block.type]}
          </Tag>
        </div>

        <Space size={2} className="blog-block-actions">
          <Tooltip title="Move Up">
            <Button
              size="small"
              type="text"
              disabled={index === 0}
              icon={<ArrowUpOutlined />}
              onClick={() => onMove(index, -1)}
            />
          </Tooltip>
          <Tooltip title="Move Down">
            <Button
              size="small"
              type="text"
              disabled={index === total - 1}
              icon={<ArrowDownOutlined />}
              onClick={() => onMove(index, 1)}
            />
          </Tooltip>
          <Tooltip title="Duplicate">
            <Button
              size="small"
              type="text"
              icon={<CopyOutlined />}
              onClick={() => onDuplicate(index)}
            />
          </Tooltip>
          <Tooltip title="Delete Block">
            <Button
              size="small"
              type="text"
              danger
              icon={<DeleteOutlined />}
              onClick={() => onDelete(index)}
            />
          </Tooltip>
        </Space>
      </div>

      {/* Block Body by Type */}
      {block.type === 'heading' && (
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <Segmented
            size="small"
            value={block.level}
            onChange={(val) =>
              onUpdate({ ...block, level: val as 2 | 3 })
            }
            options={[
              { label: 'H2', value: 2 },
              { label: 'H3', value: 3 },
            ]}
          />
          <Input
            value={block.text}
            onChange={(e) => onUpdate({ ...block, text: e.target.value })}
            placeholder="Section heading (appears in Table of Contents)..."
            style={{
              flex: 1,
              minWidth: 200,
              fontWeight: 700,
              fontSize: block.level === 2 ? 18 : 16,
            }}
          />
        </div>
      )}

      {block.type === 'paragraph' && (
        <RichParagraphEditor
          html={block.html}
          onChange={(html) => onUpdate({ ...block, html })}
        />
      )}

      {block.type === 'image' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {block.url ? (
            <div style={{ position: 'relative' }}>
              <img
                src={block.url}
                alt={block.alt || 'Uploaded preview'}
                style={{
                  width: '100%',
                  maxHeight: 280,
                  objectFit: 'cover',
                  borderRadius: 10,
                  display: 'block',
                }}
              />
              <Button
                size="small"
                danger
                icon={<DeleteOutlined />}
                onClick={() => onUpdate({ ...block, url: '' })}
                style={{ position: 'absolute', top: 10, right: 10 }}
              >
                Replace
              </Button>
            </div>
          ) : (
            <Upload.Dragger
              {...makeUploadProps((url) => onUpdate({ ...block, url }))}
              style={{ borderRadius: 10, backgroundColor: BRAND_TOKENS.surfaceGray }}
            >
              <p className="ant-upload-drag-icon">
                <CloudUploadOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
              </p>
              <p className="ant-upload-text" style={{ fontSize: 13.5 }}>
                Drag &amp; drop an image here, or click to browse
              </p>
              <p className="ant-upload-hint" style={{ fontSize: 12 }}>
                Uploads via /api/admin/uploads (R2 WebP) with instant preview
              </p>
            </Upload.Dragger>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 10,
            }}
          >
            <Input
              value={block.alt}
              onChange={(e) => onUpdate({ ...block, alt: e.target.value })}
              placeholder="Alt text (SEO accessibility)"
            />
            <Input
              value={block.caption}
              onChange={(e) => onUpdate({ ...block, caption: e.target.value })}
              placeholder="Caption (optional)"
            />
            <Select<ImageLayout>
              value={block.layout}
              onChange={(layout) => onUpdate({ ...block, layout })}
              options={[
                { label: 'Standard Width', value: 'standard' },
                { label: 'Wide', value: 'wide' },
                { label: 'Full Width', value: 'full' },
              ]}
            />
          </div>
        </div>
      )}

      {block.type === 'gallery' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 12,
          }}
        >
          {([0, 1] as const).map((slot) => {
            const img = block.images[slot];
            return (
              <div
                key={slot}
                style={{
                  padding: 10,
                  borderRadius: 10,
                  backgroundColor: BRAND_TOKENS.surfaceGray,
                  border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                {img.url ? (
                  <div style={{ position: 'relative' }}>
                    <img
                      src={img.url}
                      alt={img.alt || `Gallery ${slot + 1}`}
                      style={{
                        width: '100%',
                        height: 150,
                        objectFit: 'cover',
                        borderRadius: 8,
                        display: 'block',
                      }}
                    />
                    <Button
                      size="small"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => {
                        const next = [...block.images] as typeof block.images;
                        next[slot] = { ...next[slot], url: '' };
                        onUpdate({ ...block, images: next });
                      }}
                      style={{ position: 'absolute', top: 6, right: 6 }}
                    />
                  </div>
                ) : (
                  <Upload.Dragger
                    {...makeUploadProps((url) => {
                      const next = [...block.images] as typeof block.images;
                      next[slot] = { ...next[slot], url };
                      onUpdate({ ...block, images: next });
                    })}
                    style={{ padding: '10px 0' }}
                  >
                    <p style={{ margin: 0, fontSize: 12.5, color: BRAND_TOKENS.bodySlate }}>
                      Drop Image {slot + 1}
                    </p>
                  </Upload.Dragger>
                )}

                <Input
                  size="small"
                  value={img.alt}
                  onChange={(e) => {
                    const next = [...block.images] as typeof block.images;
                    next[slot] = { ...next[slot], alt: e.target.value };
                    onUpdate({ ...block, images: next });
                  }}
                  placeholder={`Image ${slot + 1} alt text`}
                />
                <Input
                  size="small"
                  value={img.caption}
                  onChange={(e) => {
                    const next = [...block.images] as typeof block.images;
                    next[slot] = { ...next[slot], caption: e.target.value };
                    onUpdate({ ...block, images: next });
                  }}
                  placeholder={`Image ${slot + 1} caption`}
                />
              </div>
            );
          })}
        </div>
      )}

      {block.type === 'quote' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <TextArea
            rows={2}
            value={block.text}
            onChange={(e) => onUpdate({ ...block, text: e.target.value })}
            placeholder="Shareable editorial highlight or quote..."
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Input
              value={block.attribution}
              onChange={(e) =>
                onUpdate({ ...block, attribution: e.target.value })
              }
              placeholder="Attribution (e.g., Art Media Strategy Desk)"
              style={{ flex: 1, minWidth: 180 }}
            />
            <Segmented
              value={block.theme}
              onChange={(val) =>
                onUpdate({ ...block, theme: val as 'dark' | 'blue' })
              }
              options={[
                { label: 'Brand Blue', value: 'blue' },
                { label: 'Obsidian Ink', value: 'dark' },
              ]}
            />
          </div>
        </div>
      )}

      {block.type === 'callout' && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            padding: 12,
            borderRadius: 10,
            backgroundColor: BRAND_TOKENS.softTint,
            borderLeft: `4px solid ${BRAND_TOKENS.primaryBlue}`,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Input
              value={block.metric}
              onChange={(e) => onUpdate({ ...block, metric: e.target.value })}
              placeholder="Key Metric (e.g., 3.2x Brand Recall)"
              style={{ width: 200, fontWeight: 700 }}
            />
            <Input
              value={block.title}
              onChange={(e) => onUpdate({ ...block, title: e.target.value })}
              placeholder="Takeaway headline"
              style={{ flex: 1, minWidth: 180 }}
            />
          </div>
          <TextArea
            rows={2}
            value={block.description}
            onChange={(e) =>
              onUpdate({ ...block, description: e.target.value })
            }
            placeholder="Supporting insight or campaign data..."
          />
        </div>
      )}

      {block.type === 'cta' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Input
            value={block.heading}
            onChange={(e) => onUpdate({ ...block, heading: e.target.value })}
            placeholder="CTA Heading"
            style={{ fontWeight: 600 }}
          />
          <Input
            value={block.subtext}
            onChange={(e) => onUpdate({ ...block, subtext: e.target.value })}
            placeholder="CTA Subtext"
          />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Input
              value={block.buttonLabel}
              onChange={(e) =>
                onUpdate({ ...block, buttonLabel: e.target.value })
              }
              placeholder="Button Label"
              style={{ width: 180 }}
            />
            <Input
              value={block.buttonHref}
              onChange={(e) =>
                onUpdate({ ...block, buttonHref: e.target.value })
              }
              placeholder="Button URL (https://...)"
              style={{ flex: 1, minWidth: 200 }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const BlogEditor: React.FC<BlogEditorProps> = ({
  initialPost,
  isNew,
  onBack,
  onSave,
}) => {
  const screens = useBreakpoint();
  const isWide = Boolean(screens.xl);
  const [messageApi, contextHolder] = message.useMessage();

  const [post, setPost] = useState<BlogPost>(initialPost);
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [savingState, setSavingState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [savedTimeLabel, setSavedTimeLabel] = useState<string>('');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const isFirstRenderRef = useRef(true);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const readingTimeMin = useMemo(
    () => calculateReadingTime(post.title, post.excerpt, post.blocks),
    [post.title, post.excerpt, post.blocks]
  );

  const buildPayload = (overrideStatus?: BlogStatus): UpsertBlogPayload => {
    const status = overrideStatus ?? post.status;
    return {
      title: post.title.trim() || 'Untitled Article',
      slug: sanitizeSlug(post.slug || post.title) || 'untitled-article',
      excerpt: post.excerpt,
      coverImageUrl: post.coverImageUrl,
      coverCaption: post.coverCaption,
      category: post.category,
      tags: post.tags,
      authorName: post.authorName,
      readingTimeMin,
      status,
      isFeatured: post.isFeatured,
      seoTitle: post.seoTitle,
      seoDescription: post.seoDescription,
      publishedAt:
        status === 'PUBLISHED' && !post.publishedAt
          ? new Date().toISOString()
          : post.publishedAt,
      blocks: post.blocks,
    };
  };

  // Debounced auto-save draft indicator
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    if (!post.title.trim() && post.blocks.length === 0) return;

    setSavingState('saving');
    const timer = window.setTimeout(() => {
      void onSave(buildPayload(), { silent: true })
        .then((saved) => {
          setPost((prev) => ({ ...prev, id: saved.id }));
          setSavingState('saved');
          setSavedTimeLabel(
            new Date().toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })
          );
        })
        .catch(() => {
          setSavingState('idle');
        });
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [
    post.title,
    post.slug,
    post.excerpt,
    post.coverImageUrl,
    post.coverCaption,
    post.category,
    post.tags,
    post.authorName,
    post.status,
    post.isFeatured,
    post.seoTitle,
    post.seoDescription,
    post.publishedAt,
    post.blocks,
  ]);

  const handleTitleChange = (title: string) => {
    setPost((prev) => ({
      ...prev,
      title,
      slug: slugTouched ? prev.slug : sanitizeSlug(title),
    }));
  };

  const handleUploadImage = async (file: File): Promise<string> => {
    if (!file.type.startsWith('image/')) {
      messageApi.error('Please upload an image file.');
      return '';
    }
    const res = await uploadAdminMedia(file);
    messageApi.success(`Uploaded "${res.fileName}"`);
    return res.url;
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setPost((prev) => {
      const oldIdx = prev.blocks.findIndex((b) => b.id === active.id);
      const newIdx = prev.blocks.findIndex((b) => b.id === over.id);
      if (oldIdx === -1 || newIdx === -1) return prev;
      return { ...prev, blocks: arrayMove(prev.blocks, oldIdx, newIdx) };
    });
  };

  const handleAddBlock = (type: BlogBlock['type'], atIndex?: number) => {
    const newBlock = createEmptyBlock(type);
    setPost((prev) => {
      const next = [...prev.blocks];
      if (atIndex === undefined) next.push(newBlock);
      else next.splice(atIndex, 0, newBlock);
      return { ...prev, blocks: next };
    });
  };

  const handleMoveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= post.blocks.length) return;
    setPost((prev) => ({
      ...prev,
      blocks: arrayMove(prev.blocks, index, target),
    }));
  };

  const handleDuplicateBlock = (index: number) => {
    const src = post.blocks[index];
    if (!src) return;
    const clone = { ...JSON.parse(JSON.stringify(src)), id: createBlockId() } as BlogBlock;
    setPost((prev) => {
      const next = [...prev.blocks];
      next.splice(index + 1, 0, clone);
      return { ...prev, blocks: next };
    });
  };

  const handleDeleteBlock = (index: number) => {
    setPost((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((_, idx) => idx !== index),
    }));
  };

  const handleManualSave = async (status?: BlogStatus) => {
    setPublishing(true);
    try {
      const saved = await onSave(buildPayload(status));
      setPost(saved);
      setSavingState('saved');
      setSavedTimeLabel(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      );
      messageApi.success(
        status === 'PUBLISHED' ? 'Article published!' : 'Changes saved.'
      );
      if (status === 'PUBLISHED') {
        setPreviewOpen(false);
      }
    } catch (err) {
      messageApi.error(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setPublishing(false);
    }
  };

  const seoTitlePreview =
    post.seoTitle.trim() || post.title.trim() || 'Article Title | Art Media Ads';
  const seoDescPreview =
    post.seoDescription.trim() ||
    post.excerpt.trim() ||
    'Read insights on Mumbai OOH, DOOH, indoor media, and 360° advertising from Art Media Ads (P) Limited.';

  return (
    <div className="dash-view-transition" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {contextHolder}

      {/* Top Sticky Action Bar */}
      <div
        className="dash-card"
        style={{
          padding: '12px 18px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <Space wrap>
          <Button icon={<ArrowLeftOutlined />} onClick={onBack}>
            Back to Blogs
          </Button>
          <Tag
            color={
              post.status === 'PUBLISHED'
                ? 'green'
                : post.status === 'SCHEDULED'
                  ? 'blue'
                  : 'default'
            }
            style={{ margin: 0, fontWeight: 600 }}
          >
            {post.status}
          </Tag>
          {savingState === 'saving' && (
            <Text style={{ fontSize: 12.5, color: BRAND_TOKENS.mutedText }}>
              Saving…
            </Text>
          )}
          {savingState === 'saved' && savedTimeLabel && (
            <Text style={{ fontSize: 12.5, color: BRAND_TOKENS.positiveText }}>
              Saved at {savedTimeLabel}
            </Text>
          )}
        </Space>

        <Space wrap>
          <Button
            icon={<EyeOutlined />}
            onClick={() => setPreviewOpen(true)}
          >
            Preview
          </Button>
          <Button
            icon={<SaveOutlined />}
            loading={publishing}
            onClick={() => void handleManualSave()}
          >
            Save Draft
          </Button>
          <Button
            type="primary"
            icon={<CheckCircleOutlined />}
            loading={publishing}
            onClick={() => void handleManualSave('PUBLISHED')}
          >
            {post.status === 'PUBLISHED' ? 'Update Published' : 'Publish'}
          </Button>
        </Space>
      </div>

      {/* 2-Column Workspace */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isWide ? 'minmax(0, 1.85fr) minmax(320px, 0.95fr)' : '1fr',
          gap: 20,
          alignItems: 'start',
        }}
      >
        {/* Left Main Block Canvas */}
        <div className="dash-card" style={{ padding: 24, minWidth: 0 }}>
          {/* Title & Excerpt */}
          <Input
            variant="borderless"
            value={post.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Article headline..."
            className="font-syne"
            style={{
              fontSize: 28,
              fontWeight: 800,
              padding: 0,
              marginBottom: 10,
              color: BRAND_TOKENS.primaryInk,
            }}
          />

          <TextArea
            variant="borderless"
            autoSize={{ minRows: 1, maxRows: 3 }}
            value={post.excerpt}
            onChange={(e) =>
              setPost((prev) => ({ ...prev, excerpt: e.target.value }))
            }
            placeholder="Write a crisp subtitle or summary excerpt..."
            style={{
              fontSize: 15.5,
              padding: 0,
              marginBottom: 18,
              color: BRAND_TOKENS.bodySlate,
            }}
          />

          {/* Cover Image Drag-and-Drop */}
          <div style={{ marginBottom: 24 }}>
            {post.coverImageUrl ? (
              <div style={{ position: 'relative' }}>
                <img
                  src={post.coverImageUrl}
                  alt={post.title || 'Cover'}
                  style={{
                    width: '100%',
                    maxHeight: 280,
                    objectFit: 'cover',
                    borderRadius: 12,
                    display: 'block',
                  }}
                />
                <Button
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() =>
                    setPost((prev) => ({ ...prev, coverImageUrl: '' }))
                  }
                  style={{ position: 'absolute', top: 10, right: 10 }}
                >
                  Remove Cover
                </Button>
                <Input
                  size="small"
                  value={post.coverCaption}
                  onChange={(e) =>
                    setPost((prev) => ({ ...prev, coverCaption: e.target.value }))
                  }
                  placeholder="Cover image caption (optional)"
                  style={{ marginTop: 8 }}
                />
              </div>
            ) : (
              <Upload.Dragger
                accept="image/*"
                showUploadList={false}
                beforeUpload={(file) => {
                  void handleUploadImage(file).then((url) => {
                    if (url) {
                      setPost((prev) => ({ ...prev, coverImageUrl: url }));
                    }
                  });
                  return false;
                }}
                style={{
                  borderRadius: 12,
                  backgroundColor: BRAND_TOKENS.surfaceGray,
                }}
              >
                <p className="ant-upload-drag-icon">
                  <CloudUploadOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
                </p>
                <p className="ant-upload-text" style={{ fontSize: 14 }}>
                  Drag &amp; drop Cover Image here, or click to upload
                </p>
                <p className="ant-upload-hint" style={{ fontSize: 12 }}>
                  Recommended 16:9 WebP / PNG / JPG
                </p>
              </Upload.Dragger>
            )}
          </div>

          {/* Sortable Drag-and-Drop Blocks */}
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={post.blocks.map((b) => b.id)}
              strategy={verticalListSortingStrategy}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {post.blocks.map((block, index) => (
                  <SortableBlockCard
                    key={block.id}
                    block={block}
                    index={index}
                    total={post.blocks.length}
                    onUpdate={(updated) =>
                      setPost((prev) => ({
                        ...prev,
                        blocks: prev.blocks.map((b) =>
                          b.id === updated.id ? updated : b
                        ),
                      }))
                    }
                    onMove={handleMoveBlock}
                    onDuplicate={handleDuplicateBlock}
                    onDelete={handleDeleteBlock}
                    onUploadImage={handleUploadImage}
                  />
                ))}
              </div>
            </SortableContext>
          </DndContext>

          {/* Inline "+ Add Block" Toolbar */}
          <div
            style={{
              marginTop: 18,
              padding: 14,
              borderRadius: 12,
              backgroundColor: BRAND_TOKENS.surfaceGray,
              border: `1px dashed ${BRAND_TOKENS.borderSubtle}`,
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: BRAND_TOKENS.mutedText,
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <PlusOutlined style={{ color: BRAND_TOKENS.primaryBlue }} />
              Add Content Block
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {BLOCK_TYPE_BUTTONS.map((btn) => (
                <Button
                  key={btn.type}
                  size="small"
                  icon={btn.icon}
                  onClick={() => handleAddBlock(btn.type)}
                  style={{ borderRadius: 8 }}
                >
                  {btn.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Publishing & SEO Sidebar */}
        <aside>
          <Collapse
            defaultActiveKey={['slug', 'publishing', 'seo']}
            style={{
              backgroundColor: BRAND_TOKENS.pureCanvas,
              borderRadius: 14,
              borderColor: BRAND_TOKENS.borderSubtle,
            }}
            items={[
              {
                key: 'slug',
                label: <strong>URL Slug &amp; Metadata</strong>,
                children: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        URL Slug
                      </Text>
                      <Input
                        size="middle"
                        value={post.slug}
                        onChange={(e) => {
                          setSlugTouched(true);
                          setPost((prev) => ({
                            ...prev,
                            slug: sanitizeSlug(e.target.value),
                          }));
                        }}
                        placeholder="kebab-case-url-slug"
                        style={{ marginTop: 4 }}
                      />
                      <div
                        style={{
                          fontSize: 11.5,
                          color: BRAND_TOKENS.primaryBlue,
                          marginTop: 4,
                          wordBreak: 'break-all',
                        }}
                      >
                        artmediaadvt.com/blogs/{post.slug || 'draft'}
                      </div>
                    </div>

                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        Category
                      </Text>
                      <Select
                        value={post.category}
                        onChange={(category) =>
                          setPost((prev) => ({ ...prev, category }))
                        }
                        style={{ width: '100%', marginTop: 4 }}
                        options={BLOG_CATEGORIES.map((c) => ({
                          label: c,
                          value: c,
                        }))}
                      />
                    </div>

                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        Tags
                      </Text>
                      <Select
                        mode="tags"
                        value={post.tags}
                        onChange={(tags) =>
                          setPost((prev) => ({ ...prev, tags }))
                        }
                        placeholder="Add tags (press Enter)"
                        style={{ width: '100%', marginTop: 4 }}
                      />
                    </div>

                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        Author Name
                      </Text>
                      <Input
                        value={post.authorName}
                        onChange={(e) =>
                          setPost((prev) => ({
                            ...prev,
                            authorName: e.target.value,
                          }))
                        }
                        style={{ marginTop: 4 }}
                      />
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 12.5,
                        padding: '8px 10px',
                        borderRadius: 8,
                        backgroundColor: BRAND_TOKENS.softTint,
                        color: BRAND_TOKENS.deepHover,
                        fontWeight: 600,
                      }}
                    >
                      <span>Estimated Reading Time</span>
                      <span>~{readingTimeMin} min read</span>
                    </div>
                  </div>
                ),
              },
              {
                key: 'publishing',
                label: <strong>Publishing Controls</strong>,
                children: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        Status
                      </Text>
                      <Select<BlogStatus>
                        value={post.status}
                        onChange={(status) =>
                          setPost((prev) => ({ ...prev, status }))
                        }
                        style={{ width: '100%', marginTop: 4 }}
                        options={[
                          { label: 'DRAFT', value: 'DRAFT' },
                          { label: 'SCHEDULED', value: 'SCHEDULED' },
                          { label: 'PUBLISHED', value: 'PUBLISHED' },
                        ]}
                      />
                    </div>

                    <div>
                      <Text strong style={{ fontSize: 12.5 }}>
                        Publish Date / Time
                      </Text>
                      <DatePicker
                        showTime
                        value={post.publishedAt ? dayjs(post.publishedAt) : null}
                        onChange={(dt) =>
                          setPost((prev) => ({
                            ...prev,
                            publishedAt: dt ? dt.toISOString() : null,
                          }))
                        }
                        style={{ width: '100%', marginTop: 4 }}
                      />
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Text strong style={{ fontSize: 12.5 }}>
                        Featured Post
                      </Text>
                      <Switch
                        checked={post.isFeatured}
                        onChange={(isFeatured) =>
                          setPost((prev) => ({ ...prev, isFeatured }))
                        }
                      />
                    </div>
                  </div>
                ),
              },
              {
                key: 'seo',
                label: <strong>SEO &amp; Social Preview</strong>,
                children: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 12.5,
                        }}
                      >
                        <Text strong>SEO Meta Title</Text>
                        <Text
                          style={{
                            color:
                              post.seoTitle.length > 60
                                ? BRAND_TOKENS.negativeText
                                : BRAND_TOKENS.mutedText,
                          }}
                        >
                          {post.seoTitle.length}/60
                        </Text>
                      </div>
                      <Input
                        value={post.seoTitle}
                        onChange={(e) =>
                          setPost((prev) => ({ ...prev, seoTitle: e.target.value }))
                        }
                        placeholder="Leave blank to use article title"
                        style={{ marginTop: 4 }}
                      />
                    </div>

                    <div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: 12.5,
                        }}
                      >
                        <Text strong>Meta Description</Text>
                        <Text
                          style={{
                            color:
                              post.seoDescription.length > 160
                                ? BRAND_TOKENS.negativeText
                                : BRAND_TOKENS.mutedText,
                          }}
                        >
                          {post.seoDescription.length}/160
                        </Text>
                      </div>
                      <TextArea
                        rows={3}
                        value={post.seoDescription}
                        onChange={(e) =>
                          setPost((prev) => ({
                            ...prev,
                            seoDescription: e.target.value,
                          }))
                        }
                        placeholder="Compelling summary for Google & AI search..."
                        style={{ marginTop: 4 }}
                      />
                    </div>

                    {/* Google Search Result Snippet Preview */}
                    <div
                      style={{
                        padding: 12,
                        borderRadius: 10,
                        backgroundColor: BRAND_TOKENS.surfaceGray,
                        border: `1px solid ${BRAND_TOKENS.borderSubtle}`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          color: BRAND_TOKENS.mutedText,
                          marginBottom: 6,
                          textTransform: 'uppercase',
                          letterSpacing: '0.04em',
                        }}
                      >
                        Google Snippet Preview
                      </div>
                      <div style={{ fontSize: 11.5, color: '#166534' }}>
                        https://artmediaadvt.com/blogs/{post.slug || 'draft'}
                      </div>
                      <div
                        style={{
                          fontSize: 15,
                          fontWeight: 600,
                          color: '#1a0dab',
                          margin: '2px 0 4px',
                          lineHeight: 1.3,
                        }}
                      >
                        {seoTitlePreview}
                      </div>
                      <div
                        style={{
                          fontSize: 12.5,
                          color: '#4b5563',
                          lineHeight: 1.45,
                        }}
                      >
                        {seoDescPreview}
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </aside>
      </div>

      {/* 1:1 Live Pre-Publish Preview Modal */}
      <BlogPreviewModal
        open={previewOpen}
        post={{ ...post, readingTimeMin }}
        onClose={() => setPreviewOpen(false)}
        publishing={publishing}
        onPublishNow={() => handleManualSave('PUBLISHED')}
      />
    </div>
  );
};

export default BlogEditor;
