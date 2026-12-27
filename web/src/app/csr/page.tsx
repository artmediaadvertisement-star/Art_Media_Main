import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  ShieldPlus,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/about/AboutMotion";

export const metadata = {
  title: "CSR & Community Work | PARI Foundation Trust",
  description:
    "As a committed Trustee of PARI Foundation Trust, Mr Sunil Ramesh Sethi supports medical assistance, education, pandemic relief, and orphan support initiatives",
  alternates: { canonical: "/csr" },
};

const initiatives = [
  {
    index: "01",
    title: "Medical Assistance",
    description:
      "Supporting life-saving medical treatments, critical care expenses, and urgent healthcare access for individuals and families in need",
    icon: HeartPulse,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
  },
  {
    index: "02",
    title: "Education Support",
    description:
      "Providing financial assistance for underprivileged children's education, school fees, books, and essential schooling requirements",
    icon: GraduationCap,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
  },
  {
    index: "03",
    title: "Pandemic Relief Work",
    description:
      "On-ground distribution of hygiene kits, essential medicines, cooked meals, and dry food supplies to families affected during the pandemic",
    icon: ShieldPlus,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
  },
  {
    index: "04",
    title: "Orphan Support",
    description:
      "Regular donation drives, nutritious meal programmes, and everyday essential care supporting orphanages and children's homes",
    icon: Users,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
  },
];

const galleryPhotos = [
  {
    src: "/media/csr/csr-relief-01.webp",
    alt: "Mr Sunil Sethi and volunteers distributing food supplies during community relief drive",
    caption: "Essential food & supply distribution to families in Mumbai",
  },
  {
    src: "/media/csr/csr-relief-02.webp",
    alt: "Mr Sunil Sethi handing out relief packets wearing protective mask and gloves",
    caption: "Hands-on pandemic relief outreach with safety precautions",
  },
  {
    src: "/media/csr/csr-relief-03.webp",
    alt: "Volunteers serving hot meals and essentials at a community relief stall",
    caption: "Community meal stall supporting daily-wage earners and commuters",
  },
  {
    src: "/media/csr/csr-relief-04.webp",
    alt: "Mr Sunil Sethi personally distributing food to a young child during relief work",
    caption: "Direct support and care reaching children and families in need",
  },
];

export default function CsrPage() {
  return (
    <main className="min-h-screen bg-white text-[#081A2E]">
      {/* Full-Bleed Editorial Hero */}
      <header className="relative flex min-h-[380px] w-full items-end overflow-hidden bg-[#081A2E] pt-28 pb-12 sm:min-h-[450px] sm:pb-16 lg:min-h-[500px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <ManagedImg
          src="/media/csr/csr-relief-03.webp"
          alt="PARI Foundation Trust community relief outreach"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#081A2E]/95 via-[#081A2E]/78 to-[#1469b3]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#081A2E]/85 to-transparent"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#BAE6FD]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 rounded-full bg-[#38BDF8]"
              />
              <span>Social Commitment — CSR</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.25rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-white">
              Giving Back Through{" "}
              <span className="font-serif-accent block font-normal italic text-[#BAE6FD]">
                PARI Foundation Trust
              </span>
            </h1>

            <p className="mt-4 max-w-[58ch] text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
              As a committed Trustee of PARI Foundation Trust, Mr Sunil Ramesh
              Sethi actively supports impactful community initiatives focused on
              social welfare and community development
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#initiatives"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline sm:text-sm"
              >
                Explore Initiatives
                <ArrowRight className="h-4 w-4 text-[#1469b3]" aria-hidden="true" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors hover:bg-white/20 !text-white !no-underline sm:text-sm"
              >
                View Outreach Gallery
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Spotlight: Social Commitment */}
      <section className="w-full bg-white py-14 sm:py-16 lg:py-24">
        <div className="grid w-full items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 xl:gap-20 xl:px-16">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
              />
              <span>PARI Foundation Trust</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.95rem]">
              Purpose that extends{" "}
              <span className="italic text-[#1469b3]">beyond business</span>
            </h2>

            <div className="mt-5 max-w-[58ch] space-y-4 text-sm leading-relaxed text-[#36556d] sm:text-base lg:text-[1.04rem]">
              <p>
                Alongside leading Art Media Advertising Pvt Ltd since 1997,
                Founder and Director Mr Sunil Ramesh Sethi serves as a dedicated
                Trustee of PARI Foundation Trust — championing grassroots
                community care with transparency and personal involvement
              </p>
              <p>
                From life-saving medical assistance and children&apos;s schooling
                support to hands-on food and hygiene distribution during times
                of crisis, every initiative focuses on delivering dignified,
                timely help where it matters most
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {["Medical Aid", "Education Access", "Crisis Relief", "Child Welfare"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE6EF] bg-[#EEF5FC]/70 px-3.5 py-1.5 text-xs font-semibold text-[#10518C]"
                  >
                    <HeartHandshake className="h-3.5 w-3.5 text-[#1469b3]" aria-hidden="true" />
                    {tag}
                  </span>
                ),
              )}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="grid grid-cols-2 items-start gap-4 sm:gap-5">
              <div className="overflow-hidden rounded-2xl border border-[#DCE6EF] bg-[#F6F8FB] shadow-md sm:rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src="/media/csr/csr-relief-01.webp"
                  alt="Community food and supply distribution led by Mr Sunil Sethi"
                  className="aspect-[3/4] h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[#DCE6EF] bg-[#F6F8FB] shadow-md sm:mt-10 sm:rounded-3xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <ManagedImg
                  src="/media/csr/csr-relief-04.webp"
                  alt="Mr Sunil Sethi handing food packets directly to a child"
                  className="aspect-[3/4] h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 Key Initiatives */}
      <section
        id="initiatives"
        className="w-full border-y border-[#DCE6EF]/80 bg-[#F6F8FB] py-14 sm:py-16 lg:py-24"
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
                />
                <span>Key Initiatives</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.65rem]">
                Four pillars of{" "}
                <span className="italic text-[#1469b3]">community care</span>
              </h2>
            </div>
            <p className="max-w-[40ch] text-sm text-[#475569] sm:text-right">
              Consistent grassroots programmes addressing urgent healthcare,
              education, relief, and child welfare needs
            </p>
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-5 lg:mt-10 lg:grid-cols-4 lg:gap-6">
            {initiatives.map(({ index, title, description, icon: Icon, accent }, idx) => (
              <Reveal key={index} delay={idx * 0.08}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1469b3]/40 hover:shadow-md sm:rounded-3xl sm:p-6 lg:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-3 right-3 font-display text-[3.5rem] font-black leading-none tracking-tighter text-[#081A2E]/[0.04] transition-transform duration-500 group-hover:-translate-y-1 sm:-bottom-4 sm:right-4 sm:text-[5.25rem]"
                  >
                    {index}
                  </span>

                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-2xl ${accent}`}
                    >
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-extrabold tabular-nums text-[#1469b3] sm:text-lg">
                      {index}
                    </span>
                  </div>

                  <h3 className="relative z-10 mt-3.5 font-display text-sm font-extrabold leading-snug tracking-tight text-[#081A2E] sm:mt-6 sm:text-xl">
                    {title}
                  </h3>
                  <p className="relative z-10 mt-1.5 text-[11px] leading-snug text-[#475569] sm:mt-2.5 sm:text-sm sm:leading-relaxed">
                    {description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Authentic Outreach Photo Gallery */}
      <section id="gallery" className="w-full bg-white py-14 sm:py-16 lg:py-24">
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
              />
              <span>On The Ground</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#081A2E] sm:text-4xl lg:text-[2.65rem]">
              Moments of{" "}
              <span className="italic text-[#1469b3]">service &amp; relief</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              Real field photographs from community food drives and essential
              relief efforts supporting families across Mumbai
            </p>
          </Reveal>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-9 sm:gap-5 lg:grid-cols-4">
            {galleryPhotos.map((photo, idx) => (
              <Reveal key={photo.src} delay={idx * 0.08}>
                <figure className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#DCE6EF] bg-[#F8FAFC] shadow-sm transition-shadow duration-300 hover:shadow-md sm:rounded-2xl">
                  <div className="overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <ManagedImg
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="flex flex-1 items-center p-2.5 text-[11px] font-medium leading-snug text-[#36556d] sm:p-4 sm:text-[13px] sm:leading-relaxed">
                    {photo.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Closing Band */}
      <section className="relative w-full overflow-hidden bg-[#1469b3] py-14 text-white sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/15 blur-3xl"
        />
        <Reveal className="relative z-10 flex w-full flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12 xl:px-16">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#DCEEFF]">
              Get Involved
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
              Interested in supporting community welfare together?
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-[#081A2E] shadow-md transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline"
            >
              Contact Us
              <ArrowRight className="h-4 w-4 text-[#1469b3]" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20 !text-white !no-underline"
            >
              Meet Art Media
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
