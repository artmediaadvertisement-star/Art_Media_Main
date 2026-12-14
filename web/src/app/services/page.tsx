import Link from "next/link";
import { PageFrame } from "@/components/layout/PageFrame";
import { PlacementCards } from "@/components/home/PlacementCards";
import { services } from "@/data/catalogue";
import { galleryImages } from "@/services/galleryContent";

export const metadata = {
  title: "Advertising services",
  description: "Explore the formats, locations and production options that fit your campaign.",
  alternates: { canonical: "/services" },
};

export default async function Page() {
  const examples = (await galleryImages()).filter(image => image.services.length > 0);
  return (
    <PageFrame title="Advertising services" intro="Explore the formats, locations and production options that fit your campaign.">
      <div className="content-grid">
        {services.map(service => (
          <Link className="content-card" href={"/services/" + service.slug} key={service.slug}>
            <small>{service.group}</small>
            <h3>{service.title}</h3>
            <p>{service.intro}</p>
            <span aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
      {examples.length > 0 && (
        <section className="mt-12">
          <h2>Campaign examples</h2>
          <PlacementCards photos={examples.slice(0, 6)} />
          <div className="link-row"><Link href="/portfolio">View all placements</Link></div>
        </section>
      )}
    </PageFrame>
  );
}
