import { PageFrame } from "@/components/layout/PageFrame";
import Link from "next/link";
import { ArrowRight, Monitor, ShoppingBag, Star, TrendingUp } from "lucide-react";

export const metadata = { title: "About Art Media", description: "A Mumbai media owner and advertising agency, founded by Sunil Sethi in 1997", alternates:{canonical:"/about"} };

const journeyItems = [
  { label: "1997", description: "The beginning – founded in Mumbai." },
  { label: "Today", description: "Growing with the city – expanding outdoor media presence." },
  { label: "Beyond", description: "Bringing outdoor, indoor, digital and live experiences together." },
];

const capabilityCards = [
  {
    title: "Outdoor\nAdvertising\n(OOH)",
    image: "/media/ooh-hoardings.webp",
    href: "/services",
    icon: Monitor,
  },
  {
    title: "Indoor\nAdvertising",
    image: "/media/verticals/vertical-transit.webp",
    href: "/services",
    icon: ShoppingBag,
  },
  {
    title: "Digital\nMarketing",
    image: "/media/verticals/vertical-digital.webp",
    href: "/services",
    icon: TrendingUp,
  },
  {
    title: "Events &\nEntertainment",
    image: "/media/verticals/vertical-entertainment.webp",
    href: "/services",
    icon: Star,
  },
];

export default function Page(){return <PageFrame title="About Art Media" intro="A Mumbai media owner and advertising agency, founded by Sunil Sethi in 1997" heroImageSrc="/media/about-banner.webp" heroTheme="light">
  <div className="relative -mt-8 -mb-16 ml-[calc(50%-50vw)] w-screen overflow-hidden bg-white min-[701px]:-mt-12 min-[701px]:-mb-20">
    {/* Single continuous page background */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/media/founder-bg.webp" alt="" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full object-cover object-right" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white" />

    <section className="relative z-10 py-12 sm:py-16 lg:py-20">
      <div className="page-width grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
      <div className="lg:col-span-7">
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
          <span aria-hidden="true" className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]" />
          <span>The Founder</span>
        </div>
        <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#081A2E] sm:text-5xl lg:text-[3.5rem]">
          A vision that
          <span className="block italic text-[#1469b3]">began in 1997</span>
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-[#102638]/90 sm:text-lg lg:text-[1.15rem]">
          Mr Sunil Sethi is the Founder and Director of Art Media Advertising Pvt Ltd, established in 1997, and has guided the company&apos;s growth in outdoor and digital advertising. Beyond business, he is also a Trustee of PARI Foundation Trust, committed to social welfare and community development.
        </p>
        <div className="mt-7">
          <div aria-hidden="true" className="mb-3 h-[2px] w-16 bg-[#1469b3]" />
          <p className="font-display text-xl font-extrabold uppercase tracking-wide text-[#081A2E] sm:text-[1.35rem]">MR. SUNIL SETHI</p>
          <p className="text-sm text-[#36556d] sm:text-base">Founder &amp; Director, Art Media</p>
        </div>
      </div>
      <div className="flex justify-center lg:col-span-5 lg:justify-end">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/media/founder.webp"
          alt="Mr. Sunil Sethi — Founder & Director, Art Media"
          className="aspect-[4/5] w-full max-w-[340px] rounded-2xl border-4 border-white/85 object-cover object-top shadow-xl"
        />
      </div>
    </div>
    </section>

    {/* Our Journey + What We Bring Together */}
    <section className="relative z-10 !mt-0 py-10 sm:py-14 lg:py-16">
      <div className="page-width space-y-14 sm:space-y-16">
      {/* Our Journey */}
      <div>
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
          <span aria-hidden="true" className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]" />
          <span>Our Journey</span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.65rem]">
          A journey shaped by{" "}
          <span className="italic text-[#1469b3]">the city.</span>
        </h2>

        <div className="relative mt-8 space-y-6 pl-8">
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[7px] top-2 w-[2px] bg-[#1469b3]/35"
          />
          {journeyItems.map((entry) => (
            <div key={entry.label} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-1.5 h-4 w-4 rounded-full bg-[#1469b3] ring-4 ring-white"
              />
              <h3 className="font-display text-lg font-extrabold text-[#1469b3] sm:text-xl">
                {entry.label}
              </h3>
              <p className="!mt-0.5 text-sm text-[#102638]/90 sm:text-base">
                {entry.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* What We Bring Together */}
      <div>
        <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
          <span aria-hidden="true" className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]" />
          <span>What We Bring Together</span>
        </div>
        <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.5rem]">
          One connected approach to{" "}
          <span className="italic text-[#1469b3]">brand visibility.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {capabilityCards.map(({ title, image, href, icon: Icon }) => (
            <Link
              key={title}
              href={href}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200/70 bg-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-1 !no-underline"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={title.replace(/\n/g, " ")}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#081A2E]/90 via-[#081A2E]/35 to-transparent"
              />
              <div className="relative z-10 flex h-full flex-col justify-end p-5 text-white">
                <Icon className="mb-2 h-6 w-6 text-white drop-shadow" aria-hidden="true" />
                <span className="whitespace-pre-line font-display text-base font-bold leading-snug text-white">
                  {title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </section>

    {/* Bottom CTA Banner */}
    <section className="relative z-10 !mt-0 py-12 sm:py-16">
      <div className="page-width flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.6rem]">
          Have a <span className="italic text-[#1469b3]">brand story</span>
          <span className="block">to put out into the world?</span>
        </h2>
        <Link
          href="/contact"
          className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#1469b3] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#10518C] !text-white !no-underline"
        >
          Let&apos;s Talk
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  </div>
</PageFrame>}
