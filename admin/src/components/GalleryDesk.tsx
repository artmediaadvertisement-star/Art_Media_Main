import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Form, Input, Modal, Popconfirm, Progress, Select, Space, Table, Tag, Typography } from 'antd';
import type { GalleryImage, GalleryMetadata } from '../../../shared/types';
import { billboardMetadata } from '../data/billboardImport';
import { API_BASE_URL, request } from '../lib/api';

const endpoint = '/api/admin/gallery';
const formats: [string, string][] = [["roadside","Roadside"],["transit","Transit"],["street","Street furniture"],["indoor","Indoor"],["digital","Digital outdoor"],["events","Events & exhibitions"],["podcasts","Podcasts"]];
const solutions: [string, string][] = [["outdoor-media","Outdoor media"],["indoor-media","Indoor media"],["transit-media","Transit media"],["digital-marketing","Digital marketing"],["events-entertainment","Events & entertainment"],["exhibitions-conferences","Exhibitions & conferences"],["digital-billboards","Digital billboards"],["static-billboards","Static billboards"],["airport-advertising","Airport advertising"],["street-furniture","Street furniture"],["event-management","Event management"],["celebrity-management","Celebrity management"]];
const optionList = (values: [string, string][]) => values.map(([value, label]) => ({ value, label }));
const initialMetadata: GalleryMetadata = {
  title: '', imageAlt: '', summary: '', category: 'roadside', categoryLabel: 'Roadside billboard',
  industry: '', services: ['outdoor-media', 'static-billboards'],
};

function toDataUrl(file: File): Promise<string> {
  if (!/\.webp$/i.test(file.name) || file.size > 3 * 1024 * 1024 || !file.size) {
    return Promise.reject(new Error('Choose a WebP file up to 3 MB.'));
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.replace(/^data:[^,]*,/, 'data:image/webp;base64,'));
      } else {
        reject(new Error('The image could not be read.'));
      }
    };
    reader.onerror = () => reject(new Error('The image could not be read.'));
    reader.readAsDataURL(file);
  });
}

function formatError(error: unknown): string {
  return error instanceof Error ? error.message : 'The request could not be completed.';
}

export function GalleryDesk() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editor, setEditor] = useState<GalleryImage | 'new' | null>(null);
  const [editorError, setEditorError] = useState('');
  const [file, setFile] = useState<File>();
  const [saving, setSaving] = useState(false);
  const [removing, setRemoving] = useState<string>();
  const [progress, setProgress] = useState<{ complete: number; total: number }>();
  const [form] = Form.useForm<GalleryMetadata>();
  const importInput = useRef<HTMLInputElement>(null);

  async function loadImages(signal?: AbortSignal) {
    setLoading(true);
    try {
      const data = await request<{ images: GalleryImage[] }>(endpoint, { signal });
      if (!signal?.aborted) setImages(data.images);
    } catch (err) {
      if (!signal?.aborted) setError(formatError(err));
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadImages(controller.signal);
    return () => controller.abort();
  }, []);

  function openEditor(image: GalleryImage | 'new') {
    setEditor(image);
    setEditorError('');
    setFile(undefined);
    form.setFieldsValue(image === 'new' ? initialMetadata : image);
  }

  async function save(metadata: GalleryMetadata) {
    if (!editor || saving) return;
    if (editor === 'new' && !file) {
      setEditorError('Choose a WebP file.');
      return;
    }

    setSaving(true);
    setEditorError('');
    try {
      const data = file && editor === 'new' ? { ...metadata, dataUrl: await toDataUrl(file) } : metadata;
      const { image } = await request<{ image: GalleryImage }>(
        editor === 'new' ? endpoint : `${endpoint}/${editor.id}`,
        { method: editor === 'new' ? 'POST' : 'PATCH', body: JSON.stringify(data) },
      );
      setImages(current => current.some(item => item.id === image.id)
        ? current.map(item => item.id === image.id ? image : item)
        : [image, ...current]);
      setNotice(editor === 'new' ? 'Image added to the gallery.' : 'Gallery details updated.');
      setError('');
      setEditor(null);
    } catch (err) {
      setEditorError(formatError(err));
    } finally {
      setSaving(false);
    }
  }

  async function remove(image: GalleryImage) {
    setRemoving(image.id);
    setError('');
    setNotice('');
    try {
      await request(`${endpoint}/${image.id}`, { method: 'DELETE' });
      setImages(current => current.filter(item => item.id !== image.id));
      setNotice('Image removed from the website and storage.');
    } catch (err) {
      setError(formatError(err));
      await loadImages();
    } finally {
      setRemoving(undefined);
    }
  }

  async function importBillboards(files: File[]) {
    if (!files.length || progress) return;
    setError('');
    setNotice('');
    setProgress({ complete: 0, total: files.length });
    const failures: string[] = [];
    let selectedCount = 0;
    let complete = 0;

    for (const file of files) {
      const metadata = billboardMetadata(file.name);
      if (!metadata) {
        failures.push(`${file.name} does not match the billboard archive.`);
      } else {
        try {
          await request(endpoint, { method: 'POST', body: JSON.stringify({
            ...metadata, dataUrl: await toDataUrl(file),
          }) });
          selectedCount += 1;
        } catch (err) {
          failures.push(`${file.name}: ${formatError(err)}`);
        }
      }
      complete += 1;
      setProgress({ complete, total: files.length });
    }

    await loadImages();
    if (selectedCount) setNotice(`${selectedCount} billboard images are in the gallery.`);
    if (failures.length) setError(`${failures.length} could not be imported. ${failures.slice(0, 3).join(' ')}`);
    setProgress(undefined);
  }

  const columns = [
    {
      title: 'Image',
      key: 'image',
      render: (_: unknown, image: GalleryImage) => (
        <Space align="center">
          {!image.removing && <img src={API_BASE_URL + image.imagePath} alt={image.imageAlt}
            loading="lazy" width={72} height={48} style={{ objectFit: 'cover', borderRadius: 5 }} />}
          <span>{image.title}</span>
        </Space>
      ),
    },
    { title: 'Format', dataIndex: 'categoryLabel', key: 'format' },
    {
      title: 'Our Solutions',
      key: 'solutions',
      render: (_: unknown, image: GalleryImage) => image.services.map(service =>
        <Tag key={service}>{solutions.find(([id]) => id === service)?.[1] ?? service}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, image: GalleryImage) => (
        <Space>
          {!image.removing && <Button onClick={() => openEditor(image)} disabled={Boolean(progress)}>Edit details</Button>}
          <Popconfirm
            title={image.removing ? 'Retry deleting this image from storage?' : 'Remove this image from the website and storage?'}
            okText="Remove"
            onConfirm={() => remove(image)}
            disabled={Boolean(removing || progress)}
          >
            <Button danger loading={removing === image.id} disabled={Boolean(progress)}>
              {image.removing ? 'Retry removal' : 'Remove'}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
      <Typography.Title level={3}>Media Gallery</Typography.Title>
      <Typography.Paragraph>Images appear in Portfolio and in the solution pages you select.</Typography.Paragraph>
      <Space wrap>
        <Button type="primary" disabled={Boolean(progress)} onClick={() => openEditor('new')}>Add WebP</Button>
        <Button disabled={Boolean(progress)} onClick={() => importInput.current?.click()}>Import billboard WebPs</Button>
        <input
          ref={importInput}
          type="file"
          accept=".webp,image/webp"
          aria-label="Choose billboard WebP files"
          multiple
          hidden
          onChange={event => {
            const files = Array.from(event.currentTarget.files ?? []);
            event.currentTarget.value = '';
            void importBillboards(files);
          }}
        />
      </Space>
      {progress && <Progress percent={Math.round(progress.complete * 100 / progress.total)}
        format={() => `${progress.complete} / ${progress.total}`} />}
      {error && <Alert showIcon type="error" message={error} />}
      {notice && <Alert showIcon type="success" message={notice} />}
      <Table rowKey="id" columns={columns} dataSource={images} loading={loading}
        pagination={{ pageSize: 12 }} scroll={{ x: 700 }} />
      <Modal title={editor === 'new' ? 'Add WebP image' : 'Edit image details'} open={editor !== null}
        onCancel={() => { if (!saving) setEditor(null); }} onOk={() => form.submit()}
        confirmLoading={saving} okText={editor === 'new' ? 'Add image' : 'Save details'} forceRender>
        <Form form={form} layout="vertical" onFinish={save}>
          {editor === 'new' && (
            <Form.Item label="WebP file" htmlFor="gallery-file" required>
              <input id="gallery-file" type="file" accept=".webp,image/webp" key={editor}
                onChange={event => {
                  const selected = event.currentTarget.files?.[0];
                  setFile(selected);
                  const known = selected && billboardMetadata(selected.name);
                  if (known) form.setFieldsValue(known);
                }} />
            </Form.Item>
          )}
          <Form.Item label="Title" name="title" rules={[{ required: true, whitespace: true }]}><Input maxLength={150} /></Form.Item>
          <Form.Item label="Image alt text" name="imageAlt" rules={[{ required: true, whitespace: true }]}><Input maxLength={300} /></Form.Item>
          <Form.Item label="Caption" name="summary"><Input.TextArea rows={2} maxLength={600} /></Form.Item>
          <Form.Item label="Portfolio category" name="category" rules={[{ required: true }]}>
            <Select options={optionList(formats)} />
          </Form.Item>
          <Form.Item label="Placement format" name="categoryLabel" rules={[{ required: true, whitespace: true }]}><Input maxLength={100} /></Form.Item>
          <Form.Item label="Industry" name="industry"><Input maxLength={100} /></Form.Item>
          <Form.Item label="Our Solutions" name="services"><Select mode="multiple" options={optionList(solutions)} /></Form.Item>
          {editorError && <Alert showIcon type="error" message={editorError} />}
        </Form>
      </Modal>
    </Space>
  );
}
