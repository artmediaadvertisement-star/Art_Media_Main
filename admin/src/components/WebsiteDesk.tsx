import {useCallback,useEffect,useState} from 'react';
import {Alert,Button,Card,Col,Empty,Input,Modal,Popconfirm,Row,Select,Space,Table,Tabs,Tag,Tooltip,Typography} from 'antd';
import {DeleteOutlined,EditOutlined,PlusOutlined} from '@ant-design/icons';
import {request, downloadApplicationCv} from '../lib/api';
import TopPagesChart, { type PageViews } from './TopPagesChart';
import type { WebsiteNotification } from '../../../shared/types';
type Entry={id:string;kind:string;name:string;email:string;status:string;receivedAt:string;details:Record<string,string>;meetingConfirmedAt:string|null;notifications:WebsiteNotification[]};
type Job={id:string;title:string;department:string;location:string;type:string;description:string;status:string};
const root='/api/admin/website/';
const msg=(error:unknown)=>error instanceof Error?error.message:'The server could not complete this request.';
function useRecords<T>(path:string,key:string){
 const [rows,setRows]=useState<T[]>([]),[error,setError]=useState(''),[loading,setLoading]=useState(true),[revision,setRevision]=useState(0);
 const reload=useCallback(()=>setRevision(n=>n+1),[]);
 useEffect(()=>{const abort=new AbortController();setLoading(true);setRows([]);setError('');
 request<Record<string,T[]>>(root+path,{signal:abort.signal}).then(data=>{if(!abort.signal.aborted)setRows(data[key]);}).catch(err=>{if(!abort.signal.aborted)setError(msg(err));}).finally(()=>{if(!abort.signal.aborted)setLoading(false);});return ()=>abort.abort();},[path,key,revision]);
 return {rows,error,setError,loading,reload};
}
function exportEntries(rows:Entry[]){
 const fields=['receivedAt','kind','name','email','status','details'] as const;
 const quote=(s:string)=>'"'+(/^[=+@\-\t\r]/.test(s)?"'":"")+s.replace(/"/g,'""')+'"';
 const data=[fields.join(','),...rows.map(r=>fields.map(k=>quote(k==='details'?JSON.stringify(Object.fromEntries(Object.entries(r.details).filter(([key]) => key !== 'cvKey'))):r[k])).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='art-media-requests.csv';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const notificationStatus: Record<WebsiteNotification['status'], string> = {
  setup_required: 'Email setup required',
  queued: 'Queued',
  retrying: 'Retry pending',
  accepted: 'Accepted by email provider',
  failed: 'Send failed',
};
const notificationLabel: Record<WebsiteNotification['audience'], string> = {
  staff: 'Team notification', customer: 'Applicant or customer receipt',
  'meeting-confirmation': 'Meeting confirmation',
};

function RequestNotifications({ notifications }: { notifications: WebsiteNotification[] }) {
  if (!notifications.length) return null;
  return (
    <section aria-label="Email notifications" style={{ marginBlock: 12 }}>
      <strong>Email notifications</strong>
      <ul>
        {notifications.map(item => (
          <li key={item.audience}>{notificationLabel[item.audience]} · {notificationStatus[item.status]}</li>
        ))}
      </ul>
    </section>
  );
}

export function RequestInbox({section}:{section:'leads'|'applications'}){
 const {rows,error,setError,loading,reload}=useRecords<Entry>(section,'records');
 const [confirming, setConfirming] = useState<string | null>(null);
 async function confirmMeeting(id: string) {
   setConfirming(id);
   setError('');
   try {
     await request(root + 'meetings/' + id + '/confirm', { method: 'POST' });
     reload();
   } catch (err) {
     setError(msg(err));
   } finally {
     setConfirming(null);
   }
 }
 const [term,setTerm]=useState(''),[filter,setFilter]=useState('All');
 const states=section==='leads'?['New','Contacted','Proposal Sent','Closed']:['New','Shortlisted','Interview','Hired','Rejected'];
 const shown=rows.filter(r=>(filter==='All'||r.status===filter)&&[r.name,r.email,r.kind,...Object.values(r.details)].join(' ').toLowerCase().includes(term.toLowerCase()));
 const change=async(id:string,status:string)=>{try{await request(root+section+'/'+id,{method:'PATCH',body:JSON.stringify({status})});reload();}catch(e){setError(msg(e));}};
 return <Card title={section==='leads'?'Campaign inquiries and meetings':'Applications'}><Space wrap><input aria-label="Search submissions" placeholder="Search submissions" value={term} onChange={e=>setTerm(e.target.value)}/><Select aria-label="Filter status" value={filter} onChange={setFilter} options={['All',...states].map(value=>({value}))}/><Button onClick={reload}>Refresh</Button><Button disabled={!shown.length} onClick={()=>exportEntries(shown)}>Export CSV</Button></Space>{error&&<Alert type="error" message={error}/>}
 <Table<Entry> rowKey="id" dataSource={shown} loading={loading} scroll={{x:720}} expandable={{ expandedRowRender: entry => (
    <div>
      <dl>
        {Object.entries(entry.details).filter(([, value]) => value).map(([key, value]) => (
          <div key={key}>
            <dt><b>{key === 'cvKey' ? 'CV' : key}</b></dt>
            <dd>
              {key === 'cvKey' ? <Button onClick={() => void downloadApplicationCv(entry.id).catch(err => setError(msg(err)))}>Download CV</Button>
                : key === 'resumeUrl' && value.startsWith('https://') ? <a href={value} target="_blank" rel="noreferrer">Open CV</a>
                : value}
            </dd>
          </div>
        ))}
      </dl>
      <RequestNotifications notifications={entry.notifications} />
      {entry.kind === 'meeting' && !entry.meetingConfirmedAt && entry.status !== 'Closed' && (
        <Popconfirm
          title="Confirm the customer's requested time?"
          description={entry.details.preferredTime?.replace('T', ' ') + ' IST. We will queue a confirmation email.'}
          okText="Confirm meeting"
          onConfirm={() => confirmMeeting(entry.id)}
        >
          <Button type="primary" loading={confirming === entry.id}>Confirm requested time</Button>
        </Popconfirm>
      )}
    </div>
  ) }} columns={[
 {title:'Name',dataIndex:'name'},{title:'Email',dataIndex:'email'},{title:'Type',render:(_,entry)=>entry.meetingConfirmedAt?<Tag color="green">Meeting confirmed</Tag>:entry.kind},
 {title:'Received',render:(_,r)=>new Date(r.receivedAt).toLocaleDateString()},
 {title:'Status',render:(_,r)=><Select aria-label={'Status for '+r.name} value={r.status} onChange={v=>void change(r.id,v)} options={states.map(value=>({value}))}/>}]} /></Card>;
}
const blank=():Job=>({id:crypto.randomUUID(),title:'',department:'',location:'Mumbai',type:'Full-time',description:'',status:'Open'});
function Jobs(){
 const {rows,error,setError,loading,reload}=useRecords<Job>('jobs','jobs');
 const [job,setJob]=useState<Job|null>(null);
 const [isNew,setIsNew]=useState(false);
 const [busy,setBusy]=useState(false);
 const [deletingId,setDeletingId]=useState<string|null>(null);
 const openNew=()=>{setIsNew(true);setError('');setJob(blank());};
 const openEdit=(record:Job)=>{setIsNew(false);setError('');setJob({...record});};
 const save=async()=>{
  if(!job)return;
  if(![job.title,job.department,job.location,job.type,job.description].every(v=>v.trim())){
   setError('Complete every job field.');
   return;
  }
  setBusy(true);setError('');
  try{await request(root+'jobs/'+job.id,{method:'PUT',body:JSON.stringify(job)});setJob(null);reload();}
  catch(err){setError(msg(err));}
  finally{setBusy(false);}
 };
 const remove=async(id:string)=>{setDeletingId(id);setError('');try{await request(root+'jobs/'+id,{method:'DELETE'});if(job?.id===id)setJob(null);reload();}catch(err){setError(msg(err));}finally{setDeletingId(null);}};
 const statusColor=(status:string)=>status==='Open'?'green':status==='Paused'?'orange':'default';
 return <Card
  title={<span style={{fontSize:18,fontWeight:700}}>Job openings</span>}
  extra={<Button type="primary" size="large" icon={<PlusOutlined/>} onClick={openNew}>Add opening</Button>}
  style={{minHeight:'calc(100vh - 260px)',borderRadius:14}}
  styles={{body:{padding:'24px 28px'}}}
 >
 {error&&!job&&<Alert type="error" message={error} style={{marginBottom:16}}/>}
 <Table<Job> rowKey="id" dataSource={rows} loading={loading} locale={{emptyText:<Empty description="No job openings yet"/>}} columns={[
  {title:'Role',dataIndex:'title',render:(title:string,r:Job)=><div><div style={{fontWeight:600}}>{title}</div>{(r.department||r.type)&&<div style={{fontSize:12,color:'#64748B'}}>{[r.department,r.type].filter(Boolean).join(' · ')}</div>}</div>},
  {title:'Location',dataIndex:'location',width:180},
  {title:'Status',dataIndex:'status',width:130,render:(status:string)=><Tag color={statusColor(status)} style={{borderRadius:999,margin:0}}>{status}</Tag>},
  {title:'Actions',align:'right',width:120,render:(_,r)=><Space size={4}><Tooltip title="Edit opening"><Button type="text" icon={<EditOutlined/>} aria-label={`Edit ${r.title}`} onClick={()=>openEdit(r)}/></Tooltip><Popconfirm title="Delete this job opening?" description="Existing applications will not be removed." okText="Delete" okButtonProps={{danger:true}} onConfirm={()=>void remove(r.id)}><Tooltip title="Delete opening"><Button type="text" danger icon={<DeleteOutlined/>} aria-label={`Delete ${r.title}`} loading={deletingId===r.id}/></Tooltip></Popconfirm></Space>}
 ]}/>
 <Modal
  title={isNew?'Add job opening':'Edit job opening'}
  open={Boolean(job)}
  onCancel={()=>setJob(null)}
  onOk={()=>void save()}
  okText={isNew?'Create opening':'Save changes'}
  confirmLoading={busy}
  width={620}
  destroyOnHidden
 >
  {job&&<div style={{display:'grid',gap:16,paddingTop:8}}>
   {error&&<Alert type="error" message={error}/>}
   <Row gutter={[16,16]}>
    <Col xs={24} sm={12}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Role Title</div>
     <Input size="large" placeholder="e.g., Media Executive" value={job.title} onChange={e=>setJob({...job,title:e.target.value})}/>
    </Col>
    <Col xs={24} sm={12}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Department</div>
     <Input size="large" placeholder="e.g., Outdoor Sales" value={job.department} onChange={e=>setJob({...job,department:e.target.value})}/>
    </Col>
    <Col xs={24} sm={12}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Location</div>
     <Input size="large" placeholder="e.g., Mumbai" value={job.location} onChange={e=>setJob({...job,location:e.target.value})}/>
    </Col>
    <Col xs={24} sm={12}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Employment Type</div>
     <Select size="large" style={{width:'100%'}} value={job.type} onChange={value=>setJob({...job,type:value})} options={['Full-time','Part-time','Contract','Internship'].map(value=>({value,label:value}))}/>
    </Col>
    <Col xs={24}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Status</div>
     <Select size="large" style={{width:'100%'}} value={job.status} onChange={value=>setJob({...job,status:value})} options={['Open','Paused','Closed'].map(value=>({value,label:value}))}/>
    </Col>
    <Col xs={24}>
     <div style={{fontSize:13,fontWeight:600,marginBottom:6}}>Description</div>
     <Input.TextArea rows={4} placeholder="Outline responsibilities, experience, and qualifications..." value={job.description} onChange={e=>setJob({...job,description:e.target.value})}/>
    </Col>
   </Row>
  </div>}
 </Modal>
 </Card>;
}
export function HiringDesk(){return <Tabs items={[{key:'jobs',label:'Openings',children:<Jobs/>},{key:'applications',label:'Applicants',children:<RequestInbox section="applications"/>}]}/>;}
export function LiveAnalytics(){const {rows,error,loading,reload}=useRecords<PageViews>('analytics','pages');return <Card title="Website visits · last 30 days" extra={<Button onClick={reload}>Refresh</Button>}>{error&&<Alert type="error" message={error}/>}<Typography.Paragraph>Consented page views: {rows.reduce((total,p)=>total+p.views,0)}</Typography.Paragraph>{!loading && !error && <div style={{ marginBottom: 24 }}><TopPagesChart pages={rows} /></div>}<Table rowKey="path" dataSource={rows} loading={loading} locale={{emptyText:<Empty description="No recorded visits"/>}} columns={[{title:'Page',dataIndex:'path'},{title:'Views',dataIndex:'views'}]}/></Card>;}
