import Link from "next/link";
import type { ReactNode } from "react";

export function PageFrame({ title, intro, children, parent }: { title: string; intro: string; children: ReactNode; parent?: { label: string; href: string } }) {
  return <main className="editorial"><header className="page-intro"><div className="page-width">
    <nav aria-label="Breadcrumb"><Link href="/">Home</Link><span> / </span>{parent && <><Link href={parent.href}>{parent.label}</Link><span> / </span></>}{title}</nav>
    <h1>{title}</h1><p>{intro}</p>
  </div></header><div className="page-width page-body">{children}</div></main>;
}

export function CampaignLink({ service }: { service?: string }) {
  return <Link className="action-link" href={service ? "/contact?service=" + encodeURIComponent(service) : "/contact"}>Plan a campaign <span aria-hidden="true">↗</span></Link>;
}
