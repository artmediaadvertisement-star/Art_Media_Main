"use client";
import {useRef,useState,type FormEvent} from "react";
import {postJson} from "@/services/apiClient";
import {services} from "@/data/catalogue";
type Mode="inquiry"|"meeting"|"application";
export function IntakeForm({mode="inquiry",service="",jobId="",profile=""}:{mode?:Mode;service?:string;jobId?:string;profile?:string}){
 const [busy,setBusy]=useState(false),[error,setError]=useState(""),[receipt,setReceipt]=useState("");
 const last=useRef({fingerprint:"",id:""});
 async function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;
   const fields=Object.fromEntries(new FormData(e.currentTarget));const body={...fields,kind:mode,jobId};const fingerprint=JSON.stringify(body);
   if(last.current.fingerprint!==fingerprint)last.current={fingerprint,id:crypto.randomUUID()};setBusy(true);setError("");
   try{const result=await postJson<typeof body & {requestId:string},{referenceId:string}>(mode==="application"?"/api/careers/applications":"/api/contact",{...body,requestId:last.current.id});
     if(!result.referenceId)throw new Error("We could not confirm receipt. Please retry.");setReceipt(result.referenceId);}
   catch(err){setError(err instanceof Error?err.message:"Please try again or email info@artmediaadvt.com.");}finally{setBusy(false);}
 }
 if(receipt)return <div className="content-card" role="status"><h3>{mode==="application"?"Application received":mode==="meeting"?"Meeting requested":"Inquiry received"}</h3><p>Your reference is {receipt}. {mode==="meeting"?"The team will contact you to confirm the time.":"The Art Media team will review your submission."}</p><button className="consent-switch" onClick={()=>{last.current={fingerprint:"",id:""};setReceipt("");}}>Start another submission</button></div>;
 const application=mode==="application";
 return <form className="intake" onSubmit={submit}><label>Full name<input name="fullName" autoComplete="name" maxLength={120} required/></label>
 <label>Email<input name="email" type="email" autoComplete="email" maxLength={254} required/></label>
 <label>Phone{!application&&" (optional)"}<input name="phone" type="tel" autoComplete="tel" maxLength={32} required={application}/></label>
 {application?<><label>Target role or profile<input name="profile" defaultValue={profile} maxLength={150} required/></label><label>Qualification<input name="qualification" maxLength={200} required/></label><label>CV link<input name="resumeUrl" type="url" pattern="https://.+" placeholder="https://" maxLength={2000} aria-describedby="cv-help" required/></label><p id="cv-help" className="wide">Share a read-only CV link accessible to the recruitment team.</p></>:<><label>Company<input name="companyName" autoComplete="organization" maxLength={200}/></label><label>Service<select name="vertical" defaultValue={service||"Integrated campaign"}>{Array.from(new Set(["Integrated campaign",...services.map(s=>s.title),...(service?[service]:[])])).map(v=><option key={v}>{v}</option>)}</select></label><label>Target market<input name="cityOrMarket" maxLength={200}/></label><label>Commercial preference<select name="dealPreference"><option>Standard plan</option><option>Package deal</option><option>Barter arrangement</option></select></label></>}
 {mode==="meeting"&&<label>Preferred date and time (IST)<input type="datetime-local" name="preferredTime" required/></label>}
 <label className="wide">{application?"Cover note (optional)":"Campaign brief"}<textarea name="message" rows={4} required={!application} maxLength={5000}/></label>
 <p className="wide"><a href="/privacy-policy">How we use your details</a></p>{error&&<p className="wide" role="alert">{error}</p>}
 <div className="wide"><button className="primary" disabled={busy}>{busy?"Sending…":application?"Send application":mode==="meeting"?"Request a meeting":"Send campaign brief"}</button></div></form>;
}
