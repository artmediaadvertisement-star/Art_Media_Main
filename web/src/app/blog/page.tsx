import Link from "next/link";
import {PageFrame} from "@/components/layout/PageFrame";
import {publicData,type BlogPost} from "@/services/publicContent";
export const dynamic="force-dynamic";
export const metadata={title:"Blog & insights",alternates:{canonical:"/blog"}};
export default async function Blog(){const data=await publicData<{blogs:BlogPost[]}>("/api/blogs").catch(()=>undefined);
return <PageFrame title="Blog & insights" intro="Field notes and perspectives on outdoor media, digital campaigns and brand experiences.">{data?.blogs.length?<div className="content-grid">{data.blogs.map(p=><Link className="content-card" href={"/blog/"+p.slug} key={p.id}><small>{p.category}</small><h3>{p.title}</h3><p>{p.excerpt}</p></Link>)}</div>:<p>{data?"There are no published articles yet.":"Articles are temporarily unavailable. Please try again shortly."}</p>}</PageFrame>}
