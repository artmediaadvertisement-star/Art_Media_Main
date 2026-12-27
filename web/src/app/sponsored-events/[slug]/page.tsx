import { notFound } from "next/navigation";
import Link from "next/link";
import { PageFrame, CampaignLink } from "@/components/layout/PageFrame";
import { events } from "@/data/catalogue";
type Props={params:Promise<{slug:string}>};
async function lookup(params:Props["params"]){const {slug}=await params;const item=events.find(entry=>entry.slug===slug);if(!item)notFound();return item;}
export async function generateMetadata({params}:Props){const item=await lookup(params);return {title:item.title,alternates:{canonical:"/sponsored-events/"+item.slug}};}
export default async function Page({params}:Props){const item=await lookup(params);return <PageFrame title={item.title} intro={item.role} parent={{label:"Sponsored events",href:"/sponsored-events"}}><section><h2>Art Media Pvt Ltd’s involvement</h2><p>{item.description}</p><div className="link-row"><CampaignLink service="Events & entertainment"/><Link href="/services/event-management">Event services</Link></div></section></PageFrame>;}
