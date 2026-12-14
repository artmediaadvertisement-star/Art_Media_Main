import { notFound } from "next/navigation";
import Link from "next/link";
import { PageFrame, CampaignLink } from "@/components/layout/PageFrame";
import { Gallery } from "@/components/home/Gallery";
import { PlacementCards } from "@/components/home/PlacementCards";
import { services } from "@/data/catalogue";
import { galleryImages } from "@/services/galleryContent";

type Props = { params: Promise<{ slug: string }> };

async function lookup(params: Props["params"]) {
  const { slug } = await params;
  const item = services.find(entry => entry.slug === slug);
  if (!item) notFound();
  return item;
}

export async function generateMetadata({ params }: Props) {
  const item = await lookup(params);
  return { title: item.title, alternates: { canonical: "/services/" + item.slug } };
}

export default async function Page({ params }: Props) {
  const item = await lookup(params);
  const photos = await galleryImages(item.slug);
  const cover = photos[0];
  return (
    <PageFrame title={item.title} intro={item.intro} parent={{ label: "Services", href: "/services" }}>
      <section className="split">
        <div>
          <h2>Formats and placements</h2>
          <p>{item.formats}.</p>
          <h2 className="mt-8">Planning your campaign</h2>
          <p>{item.planning} Our team will confirm the applicable market, timing and availability with you.</p>
          <div className="link-row">
            <CampaignLink service={item.title} />
            <Link href="/portfolio">View portfolio</Link>
          </div>
        </div>
        {cover ? (
          <img className="feature-photo" src={cover.imageSrc} alt={cover.imageAlt} />
        ) : ["Outdoor", "Transit"].includes(item.group) && (
          <img className="feature-photo" src={"/media/" + item.image + ".jpg"} alt="Illustrative placement from the Art Media network" />
        )}
      </section>
      {photos.length > 0 && (
        <section className="mt-12">
          <h2>Campaign examples</h2>
          <PlacementCards photos={photos.slice(0, 6)} />
          <div className="link-row"><Gallery photos={photos} /></div>
        </section>
      )}
    </PageFrame>
  );
}
