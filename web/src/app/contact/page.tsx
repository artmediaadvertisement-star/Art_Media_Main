import {PageFrame} from "@/components/layout/PageFrame";
import {IntakeForm} from "@/components/home/IntakeForm";
import {Booking} from "@/components/home/Booking";
import {siteConfig as site} from "@/data/site";
export const metadata={title:"Contact & campaign planning",alternates:{canonical:"/contact"}};
export default async function Contact({searchParams}:{searchParams:Promise<{service?:string}>}){
const {service}=await searchParams;
const links=(process.env.CAL_BOOKING_OPTIONS||"").split("\n").map(row=>row.split("|")).map(([title,url])=>({title:title?.trim(),url:url?.trim()})).filter(l=>l.title&&/^https:\/\/(?:www\.)?cal\.com\/[\w-]+\/[\w-]+\/?$/.test(l.url||""));
return <PageFrame title="Plan a campaign" intro="Tell us where you want to be seen, who you want to reach and when you want to go live."><section className="split"><div><h2>Send a brief</h2><address><p>{site.officeAddress}</p><div className="link-row"><a href="https://share.google/Eg0IbEeFFWfq0HQZf">Get directions</a><a href="tel:+912228065555">022 2806 5555</a></div><a href={"mailto:"+site.contactEmail}>{site.contactEmail}</a></address><div className="link-row"><a href="#book">Arrange a meeting</a>{site.whatsappNumber&&<a href={"https://wa.me/"+site.whatsappNumber.replace(/\D/g,"")}>WhatsApp</a>}</div></div><IntakeForm service={service}/></section><Booking links={links}/></PageFrame>;}
