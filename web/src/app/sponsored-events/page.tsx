import { PageFrame } from "@/components/layout/PageFrame";
import Link from "next/link";
import { events } from "@/data/catalogue";
export const metadata = { title: "Sponsored events", description: "Media partnerships across entertainment, industry and campus events.", alternates:{canonical:"/sponsored-events"} };
export default function Page(){return <PageFrame title="Sponsored events" intro="Media partnerships across entertainment, industry and campus events."><div className="content-grid">{events.map(e=><Link className="content-card" href={"/sponsored-events/"+e.slug} key={e.slug}><small>{e.role}</small><h3>{e.title}</h3><p>{e.description}</p></Link>)}</div></PageFrame>}
