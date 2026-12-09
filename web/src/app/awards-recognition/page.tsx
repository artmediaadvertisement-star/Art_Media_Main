import { AwardHighlights } from "@/components/home/AwardHighlights";
import { PageFrame } from "@/components/layout/PageFrame";
import { awards } from "@/data/catalogue";
export const metadata = { title: "Awards & recognition", description: "Industry recognition from the Art Media company profile, organised by year.", alternates:{canonical:"/awards-recognition"} };
export default function Page(){return <PageFrame title="Awards & recognition" intro="Industry recognition from the Art Media company profile, organised by year."><AwardHighlights/><section aria-label="Awards by year">{[...new Set(awards.map(a=>a.year))].map(year=><section className="split" key={year}><h2>{year}</h2><div>{awards.filter(a=>a.year===year).map(a=><article className="record" key={a.title}><h3>{a.title}</h3>{a.issuer!==a.title&&<p>{a.issuer}</p>}</article>)}</div></section>)}</section></PageFrame>}
