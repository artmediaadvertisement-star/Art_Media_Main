import { ManagedImg } from "@/components/media/ManagedMedia";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageFrame, CampaignLink } from "@/components/layout/PageFrame";
import { Gallery } from "@/components/home/Gallery";
import { portfolioEntries } from "@/services/portfolioContent";

type Props = { params: Promise<{ slug: string }> };

async function lookup(params: Props["params"]) {
  const [{ slug }, entries] = await Promise.all([params, portfolioEntries()]);
  const index = entries.findIndex(entry => entry.id === slug);
  if (index < 0) notFound();
  return { item: entries[index], entries, index };
}

export async function generateMetadata({ params }: Props) {
  const { item } = await lookup(params);
  return { title: item.title, alternates: { canonical: "/portfolio/" + item.id } };
}

export default async function Page({ params }: Props) {
  const { item, entries, index } = await lookup(params);
  return (
    <PageFrame title={item.title} intro={item.summary} parent={{ label: "Portfolio", href: "/portfolio" }}>
      <section className="split">
        <ManagedImg className="feature-photo" src={item.imageSrc} alt={item.imageAlt} />
        <div>
          <h2>{item.categoryLabel}</h2>
          <p>Share your intended market and campaign dates for a site-by-site availability check.</p>
          <div className="link-row">
            <Gallery photos={entries} initial={index} />
            <CampaignLink service={item.title} />
            <Link href="/portfolio">All placements</Link>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}
