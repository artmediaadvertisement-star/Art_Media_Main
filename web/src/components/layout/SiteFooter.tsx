import Image from "next/image";
import Link from "next/link";
import {siteConfig} from "@/data/site";
const links=[["About us","/about"],["Services","/services"],["Portfolio","/portfolio"],["Awards","/awards-recognition"],["Sponsored events","/sponsored-events"],["Community","/csr"],["Careers","/careers"],["Blog","/blog"],["Contact Us","/contact"]];
export function SiteFooter(){
  return <footer id="footer" className="relative overflow-hidden bg-[#081523] text-white">
    <div className="page-width grid gap-10 py-14 md:grid-cols-3">
      <div><Link href="/"><Image src={siteConfig.logoColorSrc} alt="Art Media home" width={165} height={85} className="rounded bg-white p-2"/></Link><p className="mt-5 max-w-xs">Outdoor media, digital campaigns and live experiences. Established in Mumbai in 1997.</p></div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-3">{links.map(([label,url])=><Link href={url} key={url}>{label}</Link>)}</nav>
      <address className="grid gap-2 not-italic"><p>{siteConfig.officeAddress}</p><a href={"mailto:"+siteConfig.contactEmail}>{siteConfig.contactEmail}</a><a href={"tel:"+siteConfig.contactPhone.replace(/[^+\d]/g,"")}>{siteConfig.contactPhone}</a><div className="flex flex-wrap gap-3">{Object.entries(siteConfig.socialLinks).filter(([,url])=>url).map(([name,url])=><a key={name} href={url!} className="capitalize">{name}</a>)}</div></address>
    </div><Image src={siteConfig.footerBgSrc} width={1600} height={330} alt="" className="max-h-56 w-full object-cover object-bottom"/>
    <div className="page-width flex flex-wrap gap-5 py-5 text-sm"><span>© {new Date().getFullYear()} Art Media Ads (P) Limited</span><Link href="/privacy-policy">Privacy policy</Link><Link href="/cookies-policy">Cookie settings</Link></div>
  </footer>;
}
