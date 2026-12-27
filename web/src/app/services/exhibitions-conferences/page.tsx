import { managedGalleries, managedEvent } from "@/services/galleryContent";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  EventsPhotoGrid,
  type EventPhotoItem,
} from "@/components/events/EventsPhotoGrid";
import { services } from "@/data/catalogue";

const exhItem = services.find(
  (entry) => entry.slug === "exhibitions-conferences",
)!;

const exhibitionPhotos: EventPhotoItem[] = Array.from(
  { length: 12 },
  (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `expo-${num}`,
      src: `/media/exhibitions/expo-${num}.webp`,
      alt: `Exhibition pavilion and trade showcase branding moment ${i + 1}`,
      caption: "NESCO Annapoorna 2026 - Exhibition & Trade Showcase",
    };
  },
);

const conferencePhotos: EventPhotoItem[] = [
  ...Array.from({ length: 14 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `etgbs-${num}`,
      src: `/media/exhibitions/etgbs-${num}.webp`,
      alt: `ET GBS Conference in Delhi photo ${i + 1}`,
      caption: "ET GBS Conference in Delhi - Brand Presence & Summit Highlights",
    };
  }),
  ...Array.from({ length: 12 }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `bhoomi-${num}`,
      src: `/media/exhibitions/bhoomi-${num}.webp`,
      alt: `Bhoomi Trivedi press conference photo ${i + 1}`,
      caption: "Bhoomi Trivedi Press Conference - Stage & Media Highlights",
    };
  }),
];

export const metadata = {
  title: exhItem.title,
  description: exhItem.intro,
  alternates: { canonical: "/services/exhibitions-conferences" },
};

export default async function ExhibitionsConferencesPage() {
  const sections=await managedGalleries("exhibitions-conferences");
  const exhibition=sections?.find(s=>s.id==="exhibitions-conferences:exhibitions");
  const conference=sections?.find(s=>s.id==="exhibitions-conferences:conferences");
  return (
    <PageFrame
      title={exhItem.title}
      intro={exhItem.intro}
      parent={{ label: "Services", href: "/services" }}
      heroImageSrc="/media/exhibitions/exhibitions-hero-banner.webp"
      heroTheme="light"
    >
      {/* Split Intro Band (matching Transit Media) */}
      <section className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 pt-4 sm:pb-14 sm:pt-6 lg:grid-cols-12 lg:gap-16 lg:pb-16 lg:pt-8">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
            />
            <span>Trade Shows &amp; Summits</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.85rem]">
            Built for high-intent
            <span className="mt-1 block italic text-[#1469b3]">
              conversations &amp; presence
            </span>
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
            From flagship trade exhibitions and custom brand pavilions to
            national leadership summits and press conferences - we design,
            brand, and execute cohesive environments where buyers, speakers, and
            sponsors connect in person
          </p>
          <div className="mt-7 [&_a]:!no-underline">
            <ArrowFillButton
              btnText="Plan an exhibition"
              href={`/contact?service=${encodeURIComponent(exhItem.title)}`}
              bgColor="#EEF5FC"
              borderColor="#1469b3"
              textColor="#10518C"
              fillBgColor="#1469b3"
              fillTextColor="#FFFFFF"
              hoverFillBgColor="#081A2E"
              hoverFillTextColor="#FFFFFF"
              arrowColor="#FFFFFF"
              hoverArrowColor="#FFFFFF"
            />
          </div>
        </div>
      </section>

      {/* Section 1: Exhibitions (Single Interactive Lightbox Gallery) */}
      {(sections===null||Boolean(exhibition?.images.length))&&<section id="exhibitions" className="!mt-12 sm:!mt-14 lg:!mt-16">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
              />
              <span>Exhibitions</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl lg:text-[2.25rem]">
              Trade Shows &amp;{" "}
              <span className="italic text-[#1469b3]">Brand Pavilions</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm text-[#36556d] sm:text-right">
            Command attention across high-footfall exhibition halls with bold
            spatial branding and immersive display design
          </p>
        </div>

        <EventsPhotoGrid photos={managedEvent(exhibition,exhibitionPhotos)} coverId={exhibition?.coverId} />
      </section>}

      {/* Section 2: Conferences (matching Transit Media category cards) */}
      {(sections===null||Boolean(conference?.images.length))&&<section
        id="conferences"
        className="!mt-14 border-t border-slate-200/80 pt-12 sm:!mt-16 sm:pt-14 lg:!mt-20 lg:pt-16"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
              />
              <span>Conferences</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl lg:text-[2.25rem]">
              Leadership Summits &amp;{" "}
              <span className="italic text-[#1469b3]">Press Briefings</span>
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm text-[#36556d] sm:text-right">
            Explore leadership summits, keynote staging, and press briefing
            highlights in one gallery
          </p>
        </div>

        <EventsPhotoGrid photos={managedEvent(conference,conferencePhotos)} coverId={conference?.coverId} />
      </section>}
      {sections?.filter(s=>s.images.length&&s.id!=="exhibitions-conferences:exhibitions"&&s.id!=="exhibitions-conferences:conferences").map(s=><section key={s.id} className="!mt-14 border-t border-slate-200/80 pt-12 sm:!mt-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#081A2E] sm:text-3xl">{s.label}</h2>
        <EventsPhotoGrid photos={managedEvent(s,[])} coverId={s.coverId}/>
      </section>)}
    </PageFrame>
  );
}
