import { PageFrame } from "@/components/layout/PageFrame";
import Link from "next/link";
import { services } from "@/data/catalogue";
export const metadata = { title: "Advertising services", description: "Explore the formats, locations and production options that fit your campaign.", alternates:{canonical:"/services"} };
export default function Page(){return <PageFrame title="Advertising services" intro="Explore the formats, locations and production options that fit your campaign."><div className="content-grid">{services.map(s=><Link className="content-card" href={"/services/"+s.slug} key={s.slug}><small>{s.group}</small><h3>{s.title}</h3><p>{s.intro}</p><span aria-hidden="true">↗</span></Link>)}</div></PageFrame>}
