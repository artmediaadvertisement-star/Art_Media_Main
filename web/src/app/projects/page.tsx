import { managedGalleries } from "@/services/galleryContent";
import { Suspense } from "react";
import { ManagedNextImage as Image } from "@/components/media/ManagedMedia";
import Link from "next/link";
import {
  PortfolioGallery,
  type PortfolioPhoto,
} from "@/components/portfolio/PortfolioGallery";
import { portfolioEntries } from "@/services/portfolioContent";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Projects",
  description:
    "Explore a collection of impactful campaigns, landmark outdoor displays and creative brand experiences from Art Media Pvt Ltd",
  alternates: { canonical: "/projects" },
};

const PROJECT_CATEGORIES = [
  {
    name: "Real Estate",
    subtitle: "Godrej, Kalpataru, Hiranandani, Rustomjee, L&T Realty",
  },
  {
    name: "Jewellery, Fashion & Retail",
    subtitle: "Tanishq, CaratLane, TBZ, Jockey, Flipkart",
  },
  {
    name: "Entertainment, Films & TV",
    subtitle: "Dhurandhar, Toy Story 5, Prime Video, ZEE5",
  },
  {
    name: "Events & Exhibitions",
    subtitle: "Dentsu Awards, Annapoorna, India 2030",
  },
  {
    name: "FMCG & Consumer Brands",
    subtitle: "Havmor, KitKat, KFC, Kwality Wall's",
  },
  {
    name: "Banking & Financial Services",
    subtitle: "Kotak, SBI, Bandhan, RuPay",
  },
  {
    name: "Corporate, Electronics & Automotive",
    subtitle: "Samsung, Croma, Tata Sierra, Vi",
  },
  {
    name: "Educational Institutions",
    subtitle: "NM College and educational campaigns",
  },
  {
    name: "Transit Media",
    subtitle: "Metro, rail, bus shelter & commuter network placements",
  },
  {
    name: "General Brand Campaigns",
    subtitle: "Multi-format outdoor & brand visibility placements",
  },
] as const;

type ProjectCategoryName = (typeof PROJECT_CATEGORIES)[number]["name"];

function classifyProject(photo: PortfolioPhoto): ProjectCategoryName {
  const industry = photo.industry.trim().toLowerCase();
  const title = photo.title.trim().toLowerCase();
  const summary = photo.summary.trim().toLowerCase();
  const text = `${industry} ${title} ${summary}`;

  if (industry === "real estate") return "Real Estate";

  if (
    industry.includes("education") ||
    /\b(nm college|college|university|school|institute|academy)\b/i.test(text)
  ) {
    return "Educational Institutions";
  }

  if (
    industry === "finance" ||
    industry === "financial services" ||
    /\b(kotak|sbi|bandhan|rupay|hdfc|icici|lic|bank|mutual fund|insurance)\b/i.test(text)
  ) {
    return "Banking & Financial Services";
  }

  if (
    industry === "entertainment" ||
    photo.category === "podcasts" ||
    /\b(dhurandhar|toy story|prime video|zee5|netflix|hotstar|film|movie|ott|cinema|bhoot bangla)\b/i.test(
      text
    )
  ) {
    return "Entertainment, Films & TV";
  }

  if (
    industry === "jewellery & fashion" ||
    industry === "jewellery" ||
    industry === "fashion" ||
    industry === "fashion accessories" ||
    industry === "lifestyle" ||
    industry === "watches" ||
    industry === "travel & luggage" ||
    /\b(tanishq|caratlane|tbz|jockey|flipkart|jewel|fashion|apparel|saree|watch)\b/i.test(
      text
    )
  ) {
    return "Jewellery, Fashion & Retail";
  }

  if (
    industry === "fmcg" ||
    industry === "food & beverage" ||
    industry === "consumer goods" ||
    /\b(havmor|kitkat|kfc|kwality|amul|mother dairy|cadbury|ice cream|food|beverage)\b/i.test(
      text
    )
  ) {
    return "FMCG & Consumer Brands";
  }

  if (
    industry === "automotive" ||
    industry === "electronics" ||
    industry === "telecommunications" ||
    /\b(samsung|croma|tata sierra|sierra|airtel|jio|vi |vodafone|automotive|suv|electronics)\b/i.test(
      text
    )
  ) {
    return "Corporate, Electronics & Automotive";
  }

  if (
    industry === "events" ||
    industry === "trade shows" ||
    photo.category === "events" ||
    /\b(dentsu|annapoorna|india 2030|exhibition|expo|conclave|awards|katha)\b/i.test(
      text
    )
  ) {
    return "Events & Exhibitions";
  }

  return "General Brand Campaigns";
}

const TRANSIT_MEDIA_PHOTOS: PortfolioPhoto[] = [
  {
    id: "transit-hero-bus-wrap",
    title: "Hero Bus Fleet Branding",
    summary: "Full-side and rear bus wrap campaign across Mumbai commuter routes",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/hero-bus-wrap.webp",
    imageAlt: "Hero motorcycle advertising wrap on Mumbai public buses",
    industry: "Transit Media",
    services: ["transit-media"],
  },
  {
    id: "transit-tvs-bus-wrap",
    title: "TVS Scooty Bus Branding",
    summary: "High-visibility bus wrap campaign reaching daily city commuters",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/tvs-bus-wrap.webp",
    imageAlt: "TVS Scooty advertising wrap on city buses",
    industry: "Transit Media",
    services: ["transit-media"],
  },
  {
    id: "transit-tata-ac-bus-wrap",
    title: "Tata AC Bus Wrap",
    summary: "Full exterior transit wrap on Mumbai AC commuter buses",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/tata-ac-bus-wrap.webp",
    imageAlt: "Tata air-conditioning advertising wrap on Mumbai AC bus",
    industry: "Transit Media",
    services: ["transit-media"],
  },
  {
    id: "transit-godrej-vijay-sales-shelter",
    title: "Godrej & Vijay Sales Bus Shelter",
    summary: "Illuminated street-level bus shelter branding in a high-footfall corridor",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/godrej-vijay-sales-bus-shelter.webp",
    imageAlt: "Godrej Locks and Vijay Sales bus shelter display",
    industry: "Transit Media",
    services: ["transit-media"],
  },
  {
    id: "transit-toll-plaza-day-night",
    title: "Art Media Pvt Ltd Toll Plaza Panels",
    summary: "Day and night toll plaza lane displays across major highway corridors",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/toll-plaza-day-night.webp",
    imageAlt: "Illuminated Art Media Pvt Ltd panels at highway toll plaza day and night",
    industry: "Transit Media",
    services: ["transit-media"],
  },
  {
    id: "transit-tata-motors-toll-plaza",
    title: "Tata Motors Toll Plaza Campaign",
    summary: "Multi-lane highway toll plaza branding with high commuter dwell time",
    category: "transit",
    categoryLabel: "Transit Media",
    imageSrc: "/media/transit/tata-motors-toll-plaza.webp",
    imageAlt: "Tata Motors campaign panels at highway toll plaza",
    industry: "Transit Media",
    services: ["transit-media"],
  },
];

function isTransitMedia(photo: PortfolioPhoto): boolean {
  if (photo.id === "orange-campaign-billboard-near-kurar-metro-0c6e8ef8c485b721") {
    return false;
  }
  const services = photo.services ?? [];
  if (services.includes("transit-media") || photo.category === "transit") {
    return true;
  }
  const text = `${photo.title} ${photo.summary}`;
  return /\b(metro|station|platform|rail|train|bus shelter|airport|transit|flight|in-flight|inflight|balloon)\b/i.test(
    text
  );
}

async function ProjectGalleries() {
  const managed = await managedGalleries("projects");
  if(managed) {
    const groups=managed.filter(section=>section.images.length).map(section=>({
      name:section.label,subtitle:PROJECT_CATEGORIES.find(cat=>cat.name===section.label)?.subtitle,
      photos:section.images,coverId:section.coverId
    }));
    return <div className="page-body w-full px-6 sm:px-10 lg:px-16 xl:px-20"><PortfolioGallery groups={groups}/></div>;
  }
  const entries = await portfolioEntries();
  const buckets = new Map<ProjectCategoryName, PortfolioPhoto[]>();

  for (const cat of PROJECT_CATEGORIES) {
    buckets.set(cat.name, []);
  }

  // Seed Transit Media with local transitmedia assets first
  buckets.get("Transit Media")?.push(...TRANSIT_MEDIA_PHOTOS);

  for (const photo of entries) {
    const category = classifyProject(photo);
    buckets.get(category)?.push(photo);
    if (isTransitMedia(photo) && category !== "Transit Media") {
      buckets.get("Transit Media")?.push(photo);
    }
  }

  const groupedPhotos = PROJECT_CATEGORIES.flatMap((cat) => {
    const photos = buckets.get(cat.name) ?? [];
    return photos.length
      ? [{ name: cat.name, subtitle: cat.subtitle, photos }]
      : [];
  });

  return (
      <div className="page-body w-full px-6 sm:px-10 lg:px-16 xl:px-20">
        {groupedPhotos.length > 0 ? (
          <PortfolioGallery groups={groupedPhotos} />
        ) : (
          <div className="rounded-2xl border border-[#DCE6EF] bg-[#F8FAFC] p-10 text-center">
            <p className="text-sm text-[#475569]">
              Projects are temporarily unavailable.{" "}
              <Link href="/contact" className="font-semibold text-[#1668B2]">
                Request relevant work
              </Link>
              .
            </p>
          </div>
        )}
      </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="editorial font-sans bg-white">
      <link
        rel="preconnect"
        href="https://api-staging-a0654c4b.up.railway.app"
        crossOrigin="anonymous"
      />
      <link
        rel="dns-prefetch"
        href="https://api-staging-a0654c4b.up.railway.app"
      />
      {/* Dark Times Square-Style Curved Billboard Hero */}
      <header className="responsive-inner-hero relative flex min-h-[460px] w-full items-center overflow-hidden bg-[#080D18] pt-28 pb-16 sm:min-h-[520px] lg:min-h-[580px]">
        <Image
          src="/media/portfolio-hero.webp"
          alt="Curved illuminated digital billboard plaza showcasing Art Media Pvt Ltd"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="responsive-dark-scrim pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080D18]/95 via-[#080D18]/58 via-42% to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080D18]/75 to-transparent"
        />

        <div className="relative z-10 w-full px-6 py-8 sm:px-10 lg:px-16 xl:px-20">
          <h1 className="font-display max-w-xl text-[clamp(2.15rem,4.2vw,3.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white lg:max-w-[46%]">
            <span className="block">Bringing Brands</span>
            <span className="block">to Life</span>
            <span className="mt-2 block">Making Every</span>
            <span className="font-serif-accent block font-normal italic text-[#0EA5E9]">
              Impression Count
            </span>
          </h1>
        </div>
      </header>

      {/* Two-Column Project Gallery Intro Band */}
      <section className="w-full px-6 pt-12 sm:px-10 lg:px-16 xl:px-20">
        <div className="relative overflow-hidden rounded-3xl border border-[#E5ECF2] bg-[#F6F8FB] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* Ambient soft glow on left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#1469b3]/10 blur-3xl"
          />

          {/* Subtle Earth Orb in background */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -right-28 top-1/2 h-[380px] w-[380px] -translate-y-1/2 opacity-80 sm:-right-20 sm:h-[460px] sm:w-[460px] lg:-right-10 lg:h-[520px] lg:w-[520px] lg:opacity-90"
            style={{
              maskImage:
                "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 48%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "radial-gradient(circle at 50% 50%, rgba(0,0,0,1) 48%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0) 100%)",
            }}
          >
            <svg
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full"
            >
              <defs>
                <radialGradient
                  id="earth-orb-surface"
                  cx="36%"
                  cy="32%"
                  r="66%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="45%" stopColor="#E0EEFC" stopOpacity="0.72" />
                  <stop offset="82%" stopColor="#BFDBFE" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#1668B2" stopOpacity="0.22" />
                </radialGradient>
                <radialGradient id="earth-orb-aura" cx="50%" cy="50%" r="50%">
                  <stop offset="68%" stopColor="#1469b3" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#1469b3" stopOpacity="0" />
                </radialGradient>
                <clipPath id="earth-orb-clip">
                  <circle cx="250" cy="250" r="188" />
                </clipPath>
              </defs>

              {/* Soft outer atmosphere */}
              <circle cx="250" cy="250" r="236" fill="url(#earth-orb-aura)" />

              {/* Slowly rotating outer orbital ring */}
              <g className="origin-center motion-safe:animate-[spin_60s_linear_infinite]">
                <circle
                  cx="250"
                  cy="250"
                  r="214"
                  stroke="#1668B2"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
              </g>

              {/* Main Earth sphere */}
              <circle
                cx="250"
                cy="250"
                r="188"
                fill="url(#earth-orb-surface)"
                stroke="#1668B2"
                strokeOpacity="0.22"
                strokeWidth="1.25"
              />

              {/* Latitude & Longitude Grid */}
              <g
                clipPath="url(#earth-orb-clip)"
                stroke="#1668B2"
                strokeOpacity="0.16"
                strokeWidth="1"
              >
                {/* Meridians */}
                <ellipse cx="250" cy="250" rx="188" ry="188" />
                <ellipse cx="250" cy="250" rx="142" ry="188" />
                <ellipse cx="250" cy="250" rx="92" ry="188" />
                <ellipse cx="250" cy="250" rx="44" ry="188" />
                <line x1="250" y1="62" x2="250" y2="438" />

                {/* Parallels */}
                <line x1="62" y1="250" x2="438" y2="250" />
                <ellipse cx="250" cy="196" rx="180" ry="34" />
                <ellipse cx="250" cy="304" rx="180" ry="34" />
                <ellipse cx="250" cy="144" rx="154" ry="26" />
                <ellipse cx="250" cy="356" rx="154" ry="26" />
                <ellipse cx="250" cy="100" rx="108" ry="18" />
                <ellipse cx="250" cy="400" rx="108" ry="18" />
              </g>

              {/* Subtle tilted orbital arc across the globe */}
              <ellipse
                cx="250"
                cy="250"
                rx="224"
                ry="72"
                transform="rotate(-22 250 250)"
                stroke="#1469b3"
                strokeOpacity="0.28"
                strokeWidth="1.25"
              />
            </svg>
          </div>

          <div className="relative z-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#1668B2]">
                Our Project Gallery
              </span>
              <h2 className="font-display mt-3 text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0E4D8A]">
                Making Brands Visible.{" "}
                <span className="font-serif-accent font-normal italic text-[#0EA5E9]">
                  Shaping India&apos;s Landscape
                </span>
              </h2>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-6 lg:pt-6">
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0E4D8A] sm:text-xl">
                Turning Advertising Spaces Into Brand Experiences
              </h3>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[#4B5563] sm:text-base">
                From iconic outdoor hoardings and digital displays to indoor
                campaigns and large-scale events, explore the work we&apos;ve
                brought to life. Every project reflects our focus on strategic
                placement, creative execution and impactful brand visibility
              </p>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="page-body w-full px-6 sm:px-10 lg:px-16 xl:px-20" aria-busy="true"><div className="h-48 animate-pulse rounded-2xl bg-[#F6F8FB]" /></div>}>
        <ProjectGalleries />
      </Suspense>
    </main>
  );
}
