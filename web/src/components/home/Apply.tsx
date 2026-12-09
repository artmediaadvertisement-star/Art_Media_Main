import {IntakeForm} from "./IntakeForm";
import { publicData } from "@/services/publicContent";
export async function Apply({jobId,profile}:{jobId?:string;profile?:string}){const form=process.env.CAREERS_FORM_URL;
  const settings = await publicData<{pdfUpload:boolean}>("/api/careers/settings").catch(()=>null);return <section id="apply"><h2>{profile?"Apply for this role":"General applications"}</h2>{form&&/^https:\/\/(?:docs\.google\.com\/forms\/|forms\.gle\/)/.test(form)?<><p>Submit your details and CV through our recruitment form.</p><a className="action-link" href={form}>Open application form</a></>:<IntakeForm mode="application" jobId={jobId} profile={profile} allowPdf={settings?.pdfUpload}/>}</section>;}
