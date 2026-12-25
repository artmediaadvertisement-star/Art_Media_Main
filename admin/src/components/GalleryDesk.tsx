import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Form, Input, Modal, Popconfirm, Progress, Select, Space, Tag, Typography, Upload, Empty, Pagination, Spin } from 'antd';
import { CloudUploadOutlined, StarOutlined, StarFilled, EditOutlined, ArrowUpOutlined, DeleteOutlined } from '@ant-design/icons';
import type { GalleryImage, GalleryMetadata } from '../../../shared/types';
import { gallerySections, galleryGroups } from '../../../api/src/galleryConfig';
import { API_BASE_URL, request } from '../lib/api';

const endpoint='/api/admin/gallery';
const groups=Object.entries(galleryGroups);
const options=gallerySections.map(s=>({value:s.id,label:galleryGroups[s.group]+' / '+s.label}));
type Details=GalleryMetadata & {sections:string[]};
type Queued={file:File;preview:string;title:string;imageAlt:string;awardYear:string;awardLabel:string;status:'queued'|'uploading'|'done'|'error';error?:string};
const defaults:Details={title:'',imageAlt:'',summary:'',category:'roadside',categoryLabel:'Roadside billboard',industry:'',services:[],awardYear:'',awardLabel:'',sections:[]};
const titleFrom=(name:string)=>name.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').replace(/\s+/g,' ').trim().slice(0,150)||'Campaign image';
const message=(e:unknown)=>e instanceof Error?e.message:'Request failed. Please retry.';
function targetMetadata(sectionId:string, title:string,alt:string):Details{
 const section=gallerySections.find(s=>s.id===sectionId);
 return {...defaults,title,imageAlt:alt,category:section?.category||'roadside',categoryLabel:section?.label||'Campaign',industry:section?.group==='projects'||section?.group==='awards'?section.label:'',services:section?.service?[section.service]:[],sections:section?[section.id]:[]};
}
async function optimize(file:File):Promise<{dataUrl:string;thumbnailDataUrl:string}>{
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25*1024*1024||!file.size)throw Error('Use JPG, PNG or WebP up to 25 MB.');
 const bitmap=await createImageBitmap(file);
 try{
  if(bitmap.width*bitmap.height>60_000_000)throw Error('Image dimensions are too large.');
  const canvas=document.createElement('canvas');
  const scale=Math.min(1,2560/Math.max(bitmap.width,bitmap.height));
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  const ctx=canvas.getContext('2d');if(!ctx)throw Error('Image conversion unavailable.');
  ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
  const thumb=document.createElement('canvas');const ratio=Math.min(1,400/Math.max(bitmap.width,bitmap.height));thumb.width=Math.max(1,Math.round(bitmap.width*ratio));thumb.height=Math.max(1,Math.round(bitmap.height*ratio));thumb.getContext('2d')!.drawImage(bitmap,0,0,thumb.width,thumb.height);const thumbnailDataUrl=thumb.toDataURL('image/webp',.78);
  // Preserve small, already-optimized WebPs without unnecessary recompression.
  if(file.type==='image/webp'&&file.size<700*1024&&scale===1)return {thumbnailDataUrl,dataUrl:await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(file);})};
  let quality=.88,blob:Blob|null=null;
  do{blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/webp',quality));quality-=.08;}while(blob&&blob.size>700*1024&&quality>=.64);
  if(!blob||blob.type!=='image/webp'||blob.size>3*1024*1024)throw Error('Could not optimize image. Try a smaller file.');
  return {thumbnailDataUrl,dataUrl:await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result));reader.onerror=reject;reader.readAsDataURL(blob!);})};
 }finally{bitmap.close();}
}
export function GalleryDesk(){
 const [images,setImages]=useState<GalleryImage[]>([]);
 const [section,setSection]=useState('outdoor-media:static');
 const [query,setQuery]=useState('');const [page,setPage]=useState(1);
 const [loading,setLoading]=useState(true);const [error,setError]=useState('');const [notice,setNotice]=useState('');
 const [queue,setQueue]=useState<Queued[]>([]);const [busy,setBusy]=useState(false);
 const [editor,setEditor]=useState<GalleryImage|null>(null);const [saving,setSaving]=useState(false);
 const [form]=Form.useForm<Details>();const [select,setSelect]=useState<string[]>([]);
 const queueRef=useRef<Queued[]>([]);queueRef.current=queue;
 const current=gallerySections.find(s=>s.id===section);
 const activeSection=current?.id;
 async function load(signal?:AbortSignal){setLoading(true);try{const data=await request<{images:GalleryImage[]}>(endpoint,{signal});if(!signal?.aborted)setImages(data.images);}catch(e){if(!signal?.aborted)setError(message(e));}finally{if(!signal?.aborted)setLoading(false);}}
 useEffect(()=>{const c=new AbortController();void load(c.signal);return()=>{c.abort();queueRef.current.forEach(q=>URL.revokeObjectURL(q.preview));};},[]);
 function chooseSection(s:string){if(busy)return;if(queue.some(q=>q.status!=='done')){setError('Finish or clear queued uploads before changing galleries.');return;}queue.forEach(q=>URL.revokeObjectURL(q.preview));setQueue([]);setSection(s);setPage(1);setSelect([]);setError('');setNotice('');}
 function enqueue(file:File){if(!activeSection||busy)return false;const title=titleFrom(file.name);const item:Queued={file,preview:URL.createObjectURL(file),title,imageAlt:title,awardYear:'',awardLabel:'',status:'queued'};setQueue(old=>[...old,item]);return false;}
 function update(index:number,patch:Partial<Queued>){setQueue(old=>old.map((q,i)=>i===index?{...q,...patch}:q));}
 async function uploadAll(){
  if(!activeSection||busy)return;const target=activeSection;setBusy(true);setError('');setNotice('');
  let success=0;
  for(let i=0;i<queue.length;i++){const q=queue[i];if(q.status==='done')continue;update(i,{status:'uploading',error:undefined});
   try{const details=targetMetadata(target,q.title,q.imageAlt);if(!q.title.trim()||!q.imageAlt.trim())throw Error('Title and alt text are required.');
    await request(endpoint,{method:'POST',body:JSON.stringify({...details,awardYear:q.awardYear,awardLabel:q.awardLabel,...await optimize(q.file)})});
    update(i,{status:'done'});success++;
   }catch(e){update(i,{status:'error',error:message(e)});}
  }
  await load();setNotice(success?success+' image(s) added. Successful uploads are newest first.':'No new uploads completed.');setBusy(false);
 }
 async function patch(id:string,body:unknown){try{await request(endpoint+'/'+id,{method:'PATCH',body:JSON.stringify(body)});await load();}catch(e){setError(message(e));}}
 function edit(img:GalleryImage){setEditor(img);form.setFieldsValue({...defaults,...img,sections:img.placements?.map(p=>p.section)??[]});}
 async function save(data:Details){if(!editor)return;setSaving(true);try{
   const assigned=data.sections.map(id=>gallerySections.find(s=>s.id===id)).filter(Boolean);
   const services=[...new Set([...(data.services??[]),...assigned.flatMap(s=>s?.service?[s.service]:[])])];
   await request(endpoint+'/'+editor.id,{method:'PATCH',body:JSON.stringify({...data,services})});setEditor(null);await load();
  }catch(e){setError(message(e));}finally{setSaving(false);}}
 async function archive(id:string){try{await request(endpoint+'/'+id,{method:'DELETE'});await load();}catch(e){setError(message(e));}}
 const visible=images.filter(img=>(section==='archive'?img.removing:!img.removing&&(section==='all'||img.placements?.some(p=>p.section===section)))&&(!query||[img.title,img.imageAlt,img.industry].join(' ').toLowerCase().includes(query.toLowerCase()))).sort((a,b)=>{
   const date=(p:GalleryImage)=>p.placements?.find(x=>x.section===section)?.positionAt??p.createdAt;
   return Date.parse(date(b))-Date.parse(date(a))||a.id.localeCompare(b.id);
 });
 const allSection=images.filter(i=>!i.removing&&i.placements?.some(p=>p.section===section)).sort((a,b)=>Date.parse(b.placements!.find(p=>p.section===section)!.positionAt)-Date.parse(a.placements!.find(p=>p.section===section)!.positionAt)||a.id.localeCompare(b.id));
 const cover=activeSection?(allSection.find(i=>i.placements?.some(p=>p.section===section&&p.isCover))??allSection[0]):undefined;
 const done=queue.filter(q=>q.status==='done'||q.status==='error').length;
 const awardEdit=Form.useWatch('sections',form)?.some(s=>s.startsWith('awards:'));
 return <div style={{width:'100%'}}>
  <style>{'.dam-shell{display:grid;grid-template-columns:230px minmax(0,1fr);gap:20px}.dam-nav{min-width:0}.dam-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}.dam-queue{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}@media(max-width:760px){.dam-shell{grid-template-columns:1fr}.dam-nav{max-height:220px;overflow:auto}}'}</style>
  <Typography.Title level={3} style={{marginTop:0}}>Media Manager</Typography.Title>
  <Typography.Paragraph type="secondary">Manage all 39 website galleries. Changes publish through the API - no website rebuild required.</Typography.Paragraph>
  <div className="dam-shell">
   <Card size="small" className="dam-nav" styles={{body:{padding:8}}}>
    <Button block type={section==='all'?'primary':'text'} onClick={()=>chooseSection('all')}>All uploads</Button>
    <Button block type={section==='archive'?'primary':'text'} onClick={()=>chooseSection('archive')}>Archived images</Button>
    {groups.map(([key,label])=><details key={key} open={current?.group===key||undefined} style={{margin:'12px 0'}}><summary style={{fontWeight:600,cursor:'pointer',padding:6}}>{label}</summary>{gallerySections.filter(s=>s.group===key).map(s=><Button key={s.id} block type={section===s.id?'primary':'text'} onClick={()=>chooseSection(s.id)} style={{height:'auto',whiteSpace:'normal',textAlign:'left',padding:'7px 10px'}}>{s.label} <span style={{opacity:.7}}>({images.filter(i=>!i.removing&&i.placements?.some(p=>p.section===s.id)).length})</span></Button>)}</details>)}
   </Card>
   <Space orientation="vertical" size="middle" style={{width:'100%',minWidth:0}}>
    <div><Typography.Title level={4} style={{margin:0}}>{current?galleryGroups[current.group]+' / '+current.label:section==='archive'?'Archived images':'All uploads'}</Typography.Title><Typography.Text type="secondary">Newest first � {visible.length} images</Typography.Text></div>
    {activeSection&&<><Upload.Dragger multiple accept="image/jpeg,image/png,image/webp" beforeUpload={enqueue} showUploadList={false} disabled={busy}><p><CloudUploadOutlined style={{fontSize:36,color:'#1668B2'}}/></p><p style={{fontWeight:600}}>Drag and drop images here, or browse files</p><p>JPG, PNG and WebP � Automatically optimized before upload</p></Upload.Dragger>
    {queue.length>0&&<Card title={'Upload queue ('+queue.length+')'} size="small" extra={<Space wrap><Button disabled={busy} onClick={()=>{queue.forEach(q=>URL.revokeObjectURL(q.preview));setQueue([]);}}>Clear queue</Button><Button type="primary" loading={busy} onClick={uploadAll}>Upload / retry</Button></Space>}>
      <Progress percent={Math.round(done*100/queue.length)}/>
      <div className="dam-queue">{queue.map((q,i)=><Card size="small" key={i} cover={<img src={q.preview} alt={q.imageAlt} style={{height:120,objectFit:'cover'}}/>}><Space orientation="vertical" style={{width:'100%'}}><Tag color={q.status==='done'?'green':q.status==='error'?'red':'blue'}>{q.status}</Tag><Input aria-label="Image title" value={q.title} disabled={busy||q.status==='done'} onChange={e=>update(i,{title:e.target.value})}/><Input aria-label="Alternative text" value={q.imageAlt} disabled={busy||q.status==='done'} onChange={e=>update(i,{imageAlt:e.target.value})}/>{current?.group==='awards'&&<><Input placeholder="Year (or Archive)" value={q.awardYear} disabled={busy} onChange={e=>update(i,{awardYear:e.target.value})}/><Input placeholder="Award honour label" value={q.awardLabel} disabled={busy} onChange={e=>update(i,{awardLabel:e.target.value})}/></>}{q.error&&<Typography.Text type="danger">{q.error}</Typography.Text>}</Space></Card>)}</div>
    </Card>}</>}
    <Input.Search placeholder="Search titles, alt text or industry" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} allowClear/>
    {error&&<Alert type="error" showIcon message={error} closable onClose={()=>setError('')}/>}
    {notice&&<Alert type="success" showIcon message={notice} closable onClose={()=>setNotice('')}/>}
    {select.length>0&&section!=='archive'&&<Space wrap><Typography.Text>{select.length} selected</Typography.Text><Popconfirm title="Remove selected images from this gallery?" onConfirm={async()=>{for(const id of select){if(activeSection)await patch(id,{action:'unassign',section});else await archive(id);}setSelect([]);}}><Button danger>Remove selected</Button></Popconfirm><Button onClick={()=>setSelect([])}>Clear selection</Button></Space>}
    <Spin spinning={loading}><div className="dam-grid">{visible.slice((page-1)*24,page*24).map(img=>{
      const placement=img.placements?.find(p=>p.section===section);const isCover=cover?.id===img.id;
      return <Card key={img.id} size="small" cover={!img.removing?<img src={API_BASE_URL+(img.thumbnailPath??img.imagePath)} alt={img.imageAlt} loading="lazy" style={{height:160,objectFit:'cover',background:'#f4f7fa'}}/>:undefined}>
       <Space orientation="vertical" style={{width:'100%'}} size={6}>
        <Space wrap>{!img.removing&&<input type="checkbox" aria-label={'Select '+img.title} checked={select.includes(img.id)} onChange={e=>setSelect(old=>e.target.checked?[...old,img.id]:old.filter(x=>x!==img.id))}/ >}{isCover&&<Tag color="gold">{placement?.isCover?'Cover':'Default cover'}</Tag>}{img.stored===false&&<Tag>Legacy source</Tag>}</Space>
        <Typography.Text strong>{img.title}</Typography.Text><Typography.Text type="secondary" ellipsis>{img.imageAlt}</Typography.Text>
        {img.awardYear&&<Tag>{img.awardYear} � {img.awardLabel}</Tag>}
        <Space wrap>{img.removing?<Button onClick={()=>patch(img.id,{action:'restore'})}>Restore</Button>:<><Button icon={<EditOutlined/>} size="small" onClick={()=>edit(img)}>Edit / assign</Button>{activeSection&&<><Button size="small" icon={placement?.isCover?<StarFilled/>:<StarOutlined/>} onClick={()=>patch(img.id,{action:'cover',section,enabled:!placement?.isCover})}>{placement?.isCover?'Clear cover':'Set cover'}</Button><Button size="small" icon={<ArrowUpOutlined/>} onClick={()=>patch(img.id,{action:'move-top',section})}>Move to top</Button></>}<Popconfirm title={activeSection?'Remove from this gallery only?':'Archive from all galleries?'} onConfirm={()=>activeSection?patch(img.id,{action:'unassign',section}):archive(img.id)}><Button size="small" danger icon={<DeleteOutlined/>}>Remove</Button></Popconfirm></>}</Space>
       </Space>
      </Card>;
    })}</div>{!loading&&!visible.length&&<Empty description="No images in this gallery"/>}</Spin>
    <Pagination current={page} pageSize={24} total={visible.length} onChange={setPage} showSizeChanger={false}/>
   </Space>
  </div>
  <Modal title="Edit image details and gallery assignments" open={!!editor} onCancel={()=>setEditor(null)} onOk={()=>form.submit()} confirmLoading={saving} forceRender>
   <Form form={form} layout="vertical" onFinish={save}>
    <Form.Item name="title" label="Title" rules={[{required:true}]}><Input maxLength={150}/></Form.Item>
    <Form.Item name="imageAlt" label="Alt text" rules={[{required:true}]}><Input maxLength={300}/></Form.Item>
    <Form.Item name="summary" label="Caption"><Input.TextArea maxLength={600}/></Form.Item>
    <Form.Item name="sections" label="Gallery placements"><Select mode="multiple" options={options}/></Form.Item>
    <Form.Item name="industry" label="Industry"><Input maxLength={100}/></Form.Item>
    <Form.Item name="categoryLabel" label="Placement label" rules={[{required:true}]}><Input maxLength={100}/></Form.Item>
    <Form.Item name="category" hidden><Input/></Form.Item><Form.Item name="services" hidden><Select mode="multiple"/></Form.Item>
    {awardEdit&&<><Form.Item name="awardYear" label="Award year (or Archive)" rules={[{required:true}]}><Input/></Form.Item><Form.Item name="awardLabel" label="Award honour label" rules={[{required:true}]}><Input maxLength={100}/></Form.Item></>}
   </Form>
  </Modal>
 </div>;
}
