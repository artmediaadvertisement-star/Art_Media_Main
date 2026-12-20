import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  RadialWedgeGallery,
  type RadialWedgeItem,
} from "@/components/ui/RadialWedgeGallery";

const verticalItems: RadialWedgeItem[] = [
  {
    id: "ooh-dooh",
    src: "/media/verticals/vertical-ooh.webp",
    alt: "OOH & DOOH outdoor skywalk gantry and metro transit media",
    title: "OOH & DOOH",
    description:
      "Billboards, outdoor media, transit and digital outdoor advertising.",
    discipline: "Outdoor & Transit",
  },
  {
    id: "digital-marketing",
    src: "/media/verticals/vertical-digital.webp",
    alt: "Illuminated digital and DOOH brand showcase campaign",
    title: "Digital Marketing",
    description: "SMM, SEO, Content Production, Consulting",
    discipline: "Digital Growth",
  },
  {
    id: "events-experiences",
    src: "/media/verticals/vertical-events.webp",
    alt: "Events & Experiences — Digital Awards Season 8 showcase",
    title: "Events & Experiences",
    description: "Corporate events, brand activations and Media partnership",
    discipline: "Live Activations",
  },
  {
    id: "entertainment-marketing",
    src: "/media/verticals/vertical-entertainment.webp",
    alt: "Entertainment Marketing — Dhamaal 4 film promotion campaign",
    title: "Entertainment Marketing",
    description: "End-to-end brand engagement",
    discipline: "Media & OTT",
  },
];

export function AboutPreviewSection() {
  return (
    <section id="about" className="bg-white py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <p className="inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1668B2]">
              <span>Art Media Ads</span>
              <span aria-hidden="true" className="h-px w-12 bg-[#1668B2]/70" />
            </p>

            <h2 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A0A0A] sm:text-4xl lg:text-[2.75rem]">
              Built on Media Ownership.
              <br />
              Driven by{" "}
              <span className="font-serif-accent font-normal italic text-[#1668B2]">
                360° Execution.
              </span>
            </h2>

            <p className="max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-[1.0625rem]">
              A Mumbai-based, media-owner advertising agency combining owned
              media, digital marketing, and live events to deliver consistent
              brand visibility.
            </p>

            <div className="pt-2">
              <ArrowFillButton
                btnText="Our Projects"
                href="/portfolio"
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

          <div className="lg:col-span-6">
            <RadialWedgeGallery
              items={verticalItems}
              defaultActive={3}
              hubTitle="360°"
              hubSubtitle="Hover to explore verticals"
              className="responsive-desktop-interaction mx-auto max-w-[490px]"
            />
            <div className="responsive-touch-only responsive-touch-grid">
              {verticalItems.map((item) => (
                <article key={item.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                  <div><h3>{item.title}</h3><p>{item.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
