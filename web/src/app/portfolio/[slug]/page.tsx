import { notFound } from "next/navigation";
import Link from "next/link";
import { PageFrame, CampaignLink } from "@/components/layout/PageFrame";
import { mediaFormats } from "@/data/home";
import { Gallery } from "@/components/home/Gallery";
type Props={params:Promise<{slug:string}>};
async function lookup(params:Props["params"]){const {slug}=await params;const item=mediaFormats.find(entry=>entry.id===slug);if(!item)notFound();return item;}
export async function generateMetadata({params}:Props){const item=await lookup(params);return {title:item.title,alternates:{canonical:"/portfolio/"+item.id}};}
export default async function Page({params}:Props){const item=await lookup(params);return <PageFrame title={item.title} intro={item.summary} parent={{label:"Portfolio",href:"/portfolio"}}><section className="split"><img className="feature-photo" src={item.imageSrc} alt={item.imageAlt}/><div><h2>{item.categoryLabel}</h2><p>Share your intended market and campaign dates for a site-by-site availability check.</p><div className="link-row"><Gallery photos={mediaFormats} initial={mediaFormats.indexOf(item)}/><CampaignLink service={item.title}/><Link href="/portfolio">All placements</Link></div></div></section></PageFrame>;}
