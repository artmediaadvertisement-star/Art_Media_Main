import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  EventsPhotoGrid,
  type EventPhotoItem,
} from "@/components/events/EventsPhotoGrid";
import { services } from "@/data/catalogue";
import { managedEvent, managedGalleries } from "@/services/galleryContent";

export const dynamic = "force-dynamic";

const eventsItem = services.find((entry) => entry.slug === "events")!;

export const metadata = {
  title: eventsItem.title,
  description: eventsItem.intro,
  alternates: { canonical: "/services/events" },
};

export default async function EventsPage() {
  const sections = await managedGalleries("events-entertainment");
  const allEventPhotos: EventPhotoItem[] = Array.from(
    { length: 19 },
    (_, i) => {
      const num = String(i + 1).padStart(2, "0");
      return {
        id: `event-local-${num}`,
        src: `/media/events-gallery/event-${num}.webp`,
        alt: `Art Media Pvt Ltd live event and brand showcase moment ${i + 1}`,
        caption: "Live Event & Brand Showcase",
      };
    },
  );

  return (
    <main className="min-h-screen bg-white text-[#081A2E]">
      {/* Split Hero Header */}
      <header className="relative w-full overflow-hidden bg-gradient-to-br from-[#081A2E] via-[#0F365E] to-[#1469b3] pt-24 pb-12 text-white sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
        />
        <div className="relative z-10 grid w-full items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 xl:px-16">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.2rem,4.8vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
              Live{" "}
              <span className="font-serif-accent block font-normal italic text-[#BAE6FD]">
                Events
              </span>
            </h1>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              {eventsItem.intro} - connecting brands with live audiences,
              cultural moments, brand launches, and on-ground activations
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2 sm:gap-3.5">
              <a
                href="#events-gallery"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline sm:gap-2 sm:px-6 sm:py-3 sm:text-sm sm:tracking-wider"
              >
                Explore Gallery
                <ArrowRight className="h-3.5 w-3.5 text-[#1469b3] sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
              <Link
                href="/services/entertainment"
                className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/35 bg-white/10 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-colors hover:bg-white/20 !text-white !no-underline sm:gap-2 sm:px-6 sm:py-3 sm:text-sm sm:tracking-wider"
              >
                Entertainment
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-white/20 bg-[#081A2E] shadow-[0_24px_56px_-18px_rgba(0,0,0,0.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <ManagedImg
                src="/media/showcase/showcase-events.webp"
                alt="Outdoor brand launch event stage and audience"
                className="aspect-square max-h-[380px] w-full object-cover object-center lg:max-h-[420px]"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Events Section */}
      <section
        id="events"
        className="w-full px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
      >
        <div className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
              />
              <span>Live Experiences &amp; Sponsorships</span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.85rem]">
              High-impact events
              <span className="mt-1 block italic text-[#0EA5E9]">
                built around audiences
              </span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
              From large-format outdoor event promotions and industry conclaves
              to cultural festivals and brand activations, we plan and execute
              end-to-end event branding that amplifies your reach before,
              during, and after show day
            </p>
            <div className="mt-7 [&_a]:!no-underline">
              <ArrowFillButton
                btnText="Plan an event"
                href={`/contact?service=${encodeURIComponent(eventsItem.title)}`}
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
        </div>

        {/* Full-Width Event Photo Gallery */}
        <div id="events-gallery">
        {(sections === null ? [{id:"fallback",label:"Events Gallery",photos:allEventPhotos,coverId:null}] : sections.filter(s=>s.images.length).map(s=>({id:s.id,label:s.id==="events-entertainment:showcases"?"Events Gallery":s.label,photos:managedEvent(s,[]),coverId:s.coverId}))).map(gallery=><div key={gallery.id} className="mt-12">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
            {gallery.label}
          </h3>
          <p className="mt-2 text-sm text-[#36556d] sm:text-base">
            Click any photograph to view it full screen
          </p>
          <EventsPhotoGrid
            photos={gallery.photos}
            coverId={gallery.coverId}
          />
        </div>)}
        </div>
      </section>
    </main>
  );
}
