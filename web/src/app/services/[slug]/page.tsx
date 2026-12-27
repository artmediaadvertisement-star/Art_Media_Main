import { ManagedImg } from "@/components/media/ManagedMedia";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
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
          <div className="mt-6">
            <ArrowFillButton
              btnText="Plan a campaign"
              href={`/contact?service=${encodeURIComponent(item.title)}`}
              bgColor="#EEF5FC"
              borderColor="#1668B2"
              textColor="#10518C"
              fillBgColor="#1668B2"
              fillTextColor="#FFFFFF"
              hoverFillBgColor="#10518C"
              hoverFillTextColor="#FFFFFF"
              arrowColor="#FFFFFF"
              hoverArrowColor="#FFFFFF"
            />
          </div>
        </div>
        {cover ? (
          <ManagedImg className="feature-photo" src={cover.imageSrc} alt={cover.imageAlt} />
        ) : ["Outdoor", "Transit"].includes(item.group) && (
          <ManagedImg className="feature-photo" src={"/media/" + item.image + ".webp"} alt="Illustrative placement from the Art Media Pvt Ltd network" />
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
