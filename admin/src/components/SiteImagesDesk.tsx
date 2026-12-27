import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Card, Empty, Input, Modal, Pagination, Popconfirm, Select, Space, Spin, Tag, Typography, Upload } from 'antd';
import { CloudUploadOutlined, EditOutlined, ReloadOutlined } from '@ant-design/icons';
import type { SiteImageSlot } from '../../../api/src/siteMediaConfig';
import { API_BASE_URL, request } from '../lib/api';
import { optimize } from '../lib/optimizeImage';
import { gallerySections, galleryGroups } from '../../../api/src/galleryConfig';

const endpoint='/api/admin/site-media';
const siteOrigin='https://art-media-main.artmediaadvertisement.workers.dev';
const errorMessage=(e:unknown)=>e instanceof Error?e.message:'Unable to complete the request. Please retry.';
const sectionLabels=new Map<string,string>(gallerySections.map(s=>[s.id,galleryGroups[s.group]+' / '+s.label]));
function useLabel(value:string) {
 return sectionLabels.get(value)??value.replace(/^(app|components|data)\//,'').replace(/\/page\.tsx$/,'').replace(/\.(ts|tsx|css)$/,'').replace(/\//g,' / ');
}
function previewUrl(slot:SiteImageSlot,original=false) {
 const url=(!original&&slot.replacement?.imagePath)||slot.preview;
 if(url.startsWith('/api/'))return API_BASE_URL+url+(original&&url.startsWith('/api/gallery/')?'?original=1':'');
 if(url.startsWith('/'))return siteOrigin+url;
 return url;
}
function Photo({slot,original=false}:{slot:SiteImageSlot;original?:boolean}) {
 const [failed,setFailed]=useState(false);
 const src=previewUrl(slot,original);
 return <div style={{height:150,background:'#f5f8fb',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
  {failed?<Typography.Text type="secondary">Preview unavailable</Typography.Text>:
   <img key={src} src={src} alt={slot.title} loading="lazy" decoding="async" onError={()=>setFailed(true)} style={{width:'100%',height:'100%',objectFit:slot.group.includes('logo')||slot.group==='Brand & footer'?'contain':'cover'}}/>}
 </div>;
}
export function SiteImagesDesk({target,onTargetHandled}:{target?:string;onTargetHandled?:()=>void}) {
 const [slots,setSlots]=useState<SiteImageSlot[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [group,setGroup]=useState('all');
 const [query,setQuery]=useState('');
 const [location,setLocation]=useState('all');
 const [page,setPage]=useState(1);
 const [selected,setSelected]=useState<SiteImageSlot|null>(null);
 const [file,setFile]=useState<File|null>(null);
 const [preview,setPreview]=useState('');
 const [alt,setAlt]=useState('');
 const [customAlt,setCustomAlt]=useState(false);
 const [busy,setBusy]=useState(false);
 const [modalError,setModalError]=useState('');
 async function load(signal?:AbortSignal) {
  setLoading(true);setError('');
  try {const data=await request<{slots:SiteImageSlot[]}>(endpoint,{signal});if(!signal?.aborted)setSlots(data.slots);}
  catch(e){if(!signal?.aborted)setError(errorMessage(e));}
  finally{if(!signal?.aborted)setLoading(false);}
 }
 useEffect(()=>{if(target)return;const c=new AbortController();void load(c.signal);return()=>c.abort();},[]);
 useEffect(()=>{
  if(!file){setPreview('');return;}
  const url=URL.createObjectURL(file);setPreview(url);
  return()=>URL.revokeObjectURL(url);
 },[file]);
 const groups=useMemo(()=>[...new Set(slots.map(s=>s.group))].sort(),[slots]);
 const filtered=useMemo(()=>slots.filter(s=>(group==='all'||s.group===group)&&(location==='all'||s.uses.includes(location))&&
  [s.title,s.source,s.group,...s.uses,...s.uses.map(useLabel)].join(' ').toLowerCase().includes(query.trim().toLowerCase())),[slots,group,location,query]);
 // A gallery card may target a photo uploaded after this tab last loaded.
 // Re-read the inventory before opening it, even if the tab already exists.
 useEffect(()=>{
  if(!target)return;
  const controller=new AbortController();
  setLoading(true);setError('');
  request<{slots:SiteImageSlot[]}>(endpoint,{signal:controller.signal}).then(data=>{
   if(controller.signal.aborted)return;
   setSlots(data.slots);setLoading(false);
   const slot=data.slots.find(s=>s.source===target);
   if(slot){open(slot);setGroup(slot.group);setLocation('all');setQuery(slot.title);setPage(1);}
   else setError('This photo is no longer in the image inventory.');
   onTargetHandled?.();
  }).catch(e=>{if(!controller.signal.aborted){setError(errorMessage(e));setLoading(false);onTargetHandled?.();}});
  return()=>controller.abort();
 },[target]);
 const pageSize=24;
 const visible=filtered.slice((page-1)*pageSize,page*pageSize);
 const locations=useMemo(()=>[...new Set(slots.filter(s=>group==='all'||s.group===group).flatMap(s=>s.uses))].sort(),[slots,group]);
 function open(slot:SiteImageSlot) {
  setSelected(slot);setFile(null);setCustomAlt(slot.replacement?.alt!=null);setAlt(slot.replacement?.alt??'');setModalError('');
 }
 async function save() {
  if(!selected||!file||busy)return;
  setBusy(true);setModalError('');setNotice('');
  try {
   const {dataUrl}=await optimize(file);
   await request(endpoint,{method:'PUT',body:JSON.stringify({source:selected.source,dataUrl,alt:customAlt?alt:null})});
   setSelected(null);setFile(null);setNotice('Image replaced. Visitors will see it on the next page load.');await load();
  }catch(e){setModalError(errorMessage(e));}finally{setBusy(false);}
 }
 async function restore(slot:SiteImageSlot) {
  setBusy(true);setNotice('');setError('');
  try{await request(endpoint,{method:'DELETE',body:JSON.stringify({source:slot.source})});setNotice('Original image restored.');await load();}
  catch(e){setError(errorMessage(e));}finally{setBusy(false);}
 }
 return <div style={{minWidth:0}}>
  <Typography.Title level={3} style={{marginTop:0}}>Website image library</Typography.Title>
  <Typography.Paragraph type="secondary">Replace an existing photo in place without changing its layout, gallery order or rebuilding the website. Shared assets update wherever they are used. Team portraits can be replaced individually.</Typography.Paragraph>
  <Space wrap style={{marginBottom:16,width:'100%'}}>
   <Input.Search allowClear placeholder="Search image, page or section" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} style={{width:270,maxWidth:'100%'}}/>
   <Select value={group} onChange={v=>{setGroup(v);setLocation('all');setPage(1);}} options={[{value:'all',label:'All image groups'},...groups.map(g=>({value:g,label:g}))]} style={{minWidth:200,maxWidth:'100%'}}/>
   <Select showSearch optionFilterProp="label" value={location} onChange={v=>{setLocation(v);setPage(1);}} options={[{value:'all',label:'All placements'},...locations.map(v=>({value:v,label:useLabel(v)}))]} style={{width:240,maxWidth:'100%'}}/>
   <Button icon={<ReloadOutlined/>} onClick={()=>void load()} disabled={loading||busy}>Refresh</Button>
   <Typography.Text type="secondary">{filtered.length} images</Typography.Text>
  </Space>
  {error&&<Alert type="error" showIcon message={error} closable onClose={()=>setError('')} style={{marginBottom:12}}/>}
  {notice&&<Alert type="success" showIcon message={notice} closable onClose={()=>setNotice('')} style={{marginBottom:12}}/>}
  <Spin spinning={loading}>
   {!visible.length&&!loading?<Empty description="No images match these filters."/>:
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(min(100%,230px),1fr))',gap:14}}>
     {visible.map(slot=><Card key={slot.source} size="small" cover={<Photo key={previewUrl(slot)} slot={slot}/>}>
      <Space direction="vertical" size={6} style={{width:'100%'}}>
       <Typography.Text strong style={{wordBreak:'break-word'}}>{slot.title}</Typography.Text>
       <Space size={4} wrap><Tag>{slot.group}</Tag>{slot.replacement&&<Tag color="blue">{slot.inherited?'Shared replacement':'Replaced'}</Tag>}</Space>
       <Typography.Text type="secondary" style={{fontSize:12,wordBreak:'break-word'}}>{slot.uses.slice(0,3).map(useLabel).join(' · ')||'Website asset library'}{slot.uses.length>3?' +'+(slot.uses.length-3)+' more':''}</Typography.Text>
       <Space wrap size={4}>
        <Button type="primary" size="small" icon={<EditOutlined/>} onClick={()=>open(slot)} disabled={busy}>Replace</Button>
        {slot.replacement&&!slot.inherited&&<Popconfirm title="Restore original image?" description="The existing layout and gallery placement will be kept." onConfirm={()=>restore(slot)} okText="Restore"><Button size="small" disabled={busy}>Restore</Button></Popconfirm>}
        {slot.inherited&&<Typography.Text type="secondary" style={{fontSize:11}}>Restore via original shared asset</Typography.Text>}
       </Space>
      </Space>
     </Card>)}
    </div>}
  </Spin>
  <Pagination current={page} pageSize={pageSize} total={filtered.length} onChange={setPage} showSizeChanger={false} style={{marginTop:20}}/>
  <Modal open={!!selected} title={selected?'Replace: '+selected.title:'Replace image'} onCancel={()=>{if(!busy){setSelected(null);setFile(null);}}} onOk={()=>void save()} okText="Optimize & replace" okButtonProps={{disabled:!file}} confirmLoading={busy} maskClosable={!busy} closable={!busy} cancelButtonProps={{disabled:busy}} destroyOnHidden>
   {selected&&<Space direction="vertical" size={14} style={{width:'100%'}}>
    <Typography.Text type="secondary">The new photo will appear in the existing image position. The original remains available to restore.</Typography.Text>
    <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:10}}>
     <div><Typography.Text strong>Current</Typography.Text><Photo key={previewUrl(selected)} slot={selected}/></div>
     <div><Typography.Text strong>New image</Typography.Text><div style={{height:150,background:'#f5f8fb',display:'grid',placeItems:'center'}}>{preview?<img src={preview} alt="New image preview" style={{width:'100%',height:150,objectFit:'contain'}}/>:<Typography.Text type="secondary">Choose a photo</Typography.Text>}</div></div>
    </div>
    <Upload.Dragger accept="image/jpeg,image/png,image/webp" multiple={false} showUploadList={false} disabled={busy} beforeUpload={candidate=>{if(!['image/jpeg','image/png','image/webp'].includes(candidate.type)||candidate.size>25*1024*1024){setModalError('Choose a JPG, PNG or WebP, up to 25 MB.');return Upload.LIST_IGNORE;}setFile(candidate);setModalError('');return false;}}>
     <p className="ant-upload-drag-icon"><CloudUploadOutlined/></p>
     <p className="ant-upload-text">Drag & drop a photo, or click to browse</p>
     <p className="ant-upload-hint">{file?.name||'JPG, PNG or WebP — optimized automatically'}</p>
    </Upload.Dragger>
    <label><input type="checkbox" checked={customAlt} onChange={e=>setCustomAlt(e.target.checked)} disabled={busy}/> Replace existing alt text</label>
    {customAlt&&<Input value={alt} maxLength={300} showCount onChange={e=>setAlt(e.target.value)} placeholder="Describe this image (blank for decorative images)" disabled={busy}/>}
    {modalError&&<Alert type="error" showIcon message={modalError}/>}
   </Space>}
  </Modal>
 </div>;
}
