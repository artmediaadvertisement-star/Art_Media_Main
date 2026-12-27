import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  ServicesGrid,
  type ServiceTileItem,
} from "@/components/services/ServicesGrid";
import { services } from "@/data/catalogue";

export const metadata = {
  title: "Advertising Services & 360° Solutions",
  description:
    "From iconic outdoor spaces to digital platforms and immersive brand experiences, we deliver integrated advertising solutions across India",
  alternates: { canonical: "/services" },
};

const HIDDEN_ON_SERVICES_PAGE = new Set([
  "static-billboards",
  "airport-advertising",
  "street-furniture",
  "event-management",
  "celebrity-management",
]);

const SERVICE_IMAGES: Record<string, string> = {
  "outdoor-media": "/media/service-ooh.webp",
  "indoor-media": "/media/service-indoor-media.webp",
  "transit-media": "/media/transit/hero-bus-wrap.webp",
  "digital-marketing": "/media/service-digital.webp",
  "events": "/media/showcase/showcase-events.webp",
  "entertainment": "/media/showcase/showcase-entertainment.webp",
  "events-entertainment": "/media/service-entertainment.webp",
  "exhibitions-conferences": "/media/service-exhibitions.webp",
  "event-management": "/media/service-events.webp",
  "celebrity-management": "/media/service-celebrity-management.webp",
};

export default function ServicesPage() {
  const serviceItems: ServiceTileItem[] = services
    .filter((service) => !HIDDEN_ON_SERVICES_PAGE.has(service.slug))
    .map((service) => ({
      slug: service.slug,
      title: service.title,
      intro: service.intro,
      group: service.group,
      imageSrc: SERVICE_IMAGES[service.slug] ?? `/media/${service.image}.webp`,
    }));

  return (
    <main className="editorial font-sans bg-white">
      {/* Dark Atmospheric Hero Banner */}
      <header className="relative flex min-h-[460px] w-full items-center overflow-hidden bg-[#080D18] pt-28 pb-16 sm:min-h-[520px] lg:min-h-[580px]">
        <Image
          src="/media/services-hero.webp"
          alt="Integrated illuminated OOH billboards, transit corridors, and urban skyline at twilight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18]/94 via-[#080D18]/60 via-48% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080D18]/80 to-transparent"
        />

        <div className="relative z-10 w-full px-6 py-8 sm:px-10 lg:px-16 xl:px-20">
          <div className="max-w-2xl">
            <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              <span className="block">Your Brand</span>
              <span className="font-serif-accent mt-1 block font-normal italic text-[#0EA5E9] drop-shadow-[0_2px_12px_rgba(20,105,179,0.35)]">
                Everywhere That Matters
              </span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              From iconic outdoor spaces to digital platforms and immersive
              brand experiences, we deliver integrated advertising solutions
              that maximize visibility and create lasting impact
            </p>
          </div>
        </div>
      </header>

      {/* Our Solutions Section */}
      <section className="w-full px-6 pt-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="relative overflow-hidden rounded-3xl border border-[#E5ECF2] bg-[#F6F8FB] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1469b3]/10 blur-3xl"
          />

          <div className="relative z-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#1469b3]">
                Our Solutions
              </span>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0E4D8A]">
                One Vision. Multiple Touchpoints.{" "}
                <span className="font-serif-accent block font-normal italic text-[#0EA5E9] sm:inline">
                  Limitless Impact
                </span>
              </h2>
            </div>

            {/* Right Column */}
            <div className="space-y-4 lg:col-span-6 lg:pt-4">
              <p className="max-w-[62ch] text-sm leading-relaxed text-[#1E293B] font-medium sm:text-base">
                At Art Media Pvt Ltd, we bring together media ownership, strategic
                planning, creative expertise and seamless execution to deliver
                impactful 360° advertising campaigns
              </p>
              <p className="max-w-[62ch] text-sm leading-relaxed text-[#4B5563] sm:text-base">
                With over 25 years of industry experience, our expertise spans
                Outdoor &amp; Digital Out-of-Home Advertising, Indoor Media,
                Digital Marketing, Events and Entertainment. From concept to
                execution, we connect brands with the right audiences, at the
                right places, across India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Photographic Tiles Grid */}
      <section className="w-full px-6 py-12 sm:px-10 sm:py-14 lg:px-16 xl:px-20">
        <ServicesGrid items={serviceItems} />

        {/* Bottom Planning Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div>
            <h3 className="font-display text-xl font-bold tracking-tight text-[#0E4D8A] sm:text-2xl">
              Planning a multi-format campaign across India?
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5563] sm:text-base">
              Share your target cities, audience, and timeline — our planning
              team will tailor the right media mix
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1469b3] px-6 py-3 text-sm font-semibold text-white !no-underline shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#10518C] hover:shadow-md"
          >
            Request a campaign brief
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
