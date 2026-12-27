import { managedGalleries, managedCategory } from "@/services/galleryContent";
import {
  ArrowRight,
  MousePointerClick,
  Search,
  Smartphone,
  Users,
} from "lucide-react";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  TransitCategoryGallery,
  type TransitCategory,
} from "@/components/home/TransitCategoryGallery";
import { services } from "@/data/catalogue";

const digitalItem = services.find((entry) => entry.slug === "digital-marketing")!;

const pillars = [
  {
    number: "01",
    title: "Interactive Digital Content",
    description:
      "Create engaging reels, carousels, and interactive brand stories that invite active participation and keep audiences exploring your message",
    icon: MousePointerClick,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
    ring: "border-[#DCE6EF] hover:border-[#1469b3]/45",
  },
  {
    number: "02",
    title: "SEO Keywords",
    description:
      "Strengthen search visibility with targeted keyword strategy so high-intent customers discover your brand at the top of search results",
    icon: Search,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
    ring: "border-[#DCE6EF] hover:border-[#1469b3]/45",
  },
  {
    number: "03",
    title: "Target Customer",
    description:
      "Map your ideal audience through precise market segmentation across age, location, interests, behavior, and buying intent",
    icon: Users,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
    ring: "border-[#DCE6EF] hover:border-[#1469b3]/45",
  },
  {
    number: "04",
    title: "Mobile Optimization",
    description:
      "Ensure every landing page, ad creative, and web experience loads fast and feels effortless across smartphones and tablets",
    icon: Smartphone,
    accent: "bg-[#EEF5FC] text-[#1469b3]",
    ring: "border-[#DCE6EF] hover:border-[#1469b3]/45",
  },
];

const workflowSteps = [
  { label: "Plan", tone: "blue" as const },
  { label: "Create", tone: "dark" as const },
  { label: "Develop & Adjust", tone: "blue" as const },
  { label: "Finalize", tone: "dark" as const },
  { label: "Launch", tone: "blue" as const },
  { label: "Review", tone: "dark" as const },
];

const digitalCategories: TransitCategory[] = [
  {
    id: "social-media-content",
    title: "Social Media & Content",
    subtitle: "Interactive reels, creative calendars, and brand storytelling built for modern feeds",
    coverSrc: "/media/digital/dm-social.webp",
    coverAlt: "Creative agency team planning social media campaigns",
    photos: [
      {
        id: "dm-social",
        title: "Social Media & Interactive Content",
        imageSrc: "/media/digital/dm-social.webp",
        imageAlt: "Creative agency team crafting interactive social media campaigns",
        caption: "Social Media & Content - Campaign planning, reels, and interactive creative direction",
      },
    ],
  },
  {
    id: "seo-search",
    title: "SEO & Search Campaigns",
    subtitle: "Keyword strategy, organic authority, and high-intent search acquisition",
    coverSrc: "/media/digital/dm-seo.webp",
    coverAlt: "SEO growth dashboard on modern laptop",
    photos: [
      {
        id: "dm-seo",
        title: "SEO & Search Visibility",
        imageSrc: "/media/digital/dm-seo.webp",
        imageAlt: "Laptop showing upward search growth analytics",
        caption: "SEO & Search Campaigns - Technical optimization and keyword ranking growth",
      },
    ],
  },
  {
    id: "performance-ads",
    title: "Performance & Display Ads",
    subtitle: "Precision-targeted paid social, programmatic display, and geographic audience reach",
    coverSrc: "/media/digital/dm-ads.webp",
    coverAlt: "Digital strategist dual-monitor campaign setup",
    photos: [
      {
        id: "dm-ads",
        title: "Targeted Paid & Display Advertising",
        imageSrc: "/media/digital/dm-ads.webp",
        imageAlt: "Digital strategist workspace with geographic ad targeting maps",
        caption: "Performance & Display Ads - Precision targeting across cities and audience segments",
      },
    ],
  },
  {
    id: "mobile-web",
    title: "Mobile & Web Experiences",
    subtitle: "Fast, conversion-focused landing pages tailored seamlessly to mobile audiences",
    coverSrc: "/media/digital/dm-mobile.webp",
    coverAlt: "Modern mobile brand website experience",
    photos: [
      {
        id: "dm-mobile",
        title: "Mobile-First Brand Experiences",
        imageSrc: "/media/digital/dm-mobile.webp",
        imageAlt: "Smartphone displaying crisp modern mobile website experience",
        caption: "Mobile & Web Experiences - Responsive landing pages built for effortless engagement",
      },
    ],
  },
  {
    id: "analytics-strategy",
    title: "Analytics & Strategy",
    subtitle: "KPI tracking, attribution review, and continuous optimization across every channel",
    coverSrc: "/media/digital/dm-analytics.webp",
    coverAlt: "Strategy room reviewing campaign performance dashboard",
    photos: [
      {
        id: "dm-analytics",
        title: "Campaign Measurement & Reporting",
        imageSrc: "/media/digital/dm-analytics.webp",
        imageAlt: "Professionals reviewing widescreen campaign analytics dashboard",
        caption: "Analytics & Strategy - Transparent performance reviews and campaign iteration",
      },
    ],
  },
];

export const metadata = {
  title: digitalItem.title,
  description: digitalItem.intro,
  alternates: { canonical: "/services/digital-marketing" },
};

export default async function DigitalMarketingPage() {
  const managed = await managedGalleries("digital-marketing");
  const visibleCategories = digitalCategories.map(category => managedCategory(category, managed?.find(section => section.id === "digital-marketing:" + category.id))).filter(category => category.photos.length);
  return (
    <PageFrame
      title={digitalItem.title}
      intro={digitalItem.intro}
      parent={{ label: "Services", href: "/services" }}
      heroImageSrc="/media/digital/dm-hero-banner.webp"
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
            <span>Digital Growth Desk</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.85rem]">
            Connecting outdoor impact
            <span className="mt-1 block italic text-[#0EA5E9]">
              across every digital screen
            </span>
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
            From social media, email, and web-based advertising to SEO and
            mobile-first landing experiences, our digital marketing team extends
            your campaign beyond the street - turning visibility into measurable
            engagement and growth
          </p>
          <div className="mt-7 [&_a]:!no-underline">
            <ArrowFillButton
              btnText="Plan a campaign"
              href={`/contact?service=${encodeURIComponent(digitalItem.title)}`}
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
      </section>

      {/* 4 Pillars: How to Do Digital Marketing Effectively */}
      <section className="!mt-14 sm:!mt-16 lg:!mt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
              />
              <span>Core Framework</span>
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl lg:text-[2.35rem]">
              How to do digital marketing{" "}
              <span className="italic text-[#0EA5E9]">effectively</span>
            </h2>
          </div>
          <p className="max-w-[40ch] text-sm text-[#475569] sm:text-right">
            Four focused pillars that shape every high-performing campaign we
            build for brands
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5">
          {pillars.map(({ number, title, description, icon: Icon, accent, ring }) => (
            <article
              key={number}
              className={`group relative overflow-hidden rounded-2xl border bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:rounded-3xl sm:p-6 lg:p-8 ${ring}`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -bottom-3 right-3 font-display text-[3.5rem] font-black leading-none tracking-tighter text-[#081A2E]/[0.04] transition-transform duration-500 group-hover:-translate-y-1 sm:-bottom-4 sm:right-5 sm:text-[6.5rem]"
              >
                {number}
              </span>

              <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-2xl ${accent}`}
                >
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <span className="font-display text-sm font-extrabold tabular-nums text-[#1469b3] sm:text-lg">
                  {number}
                </span>
              </div>

              <h3 className="relative z-10 mt-3 font-display text-sm font-extrabold leading-snug tracking-tight text-[#0E4D8A] sm:mt-5 sm:text-xl lg:text-2xl">
                {title}
              </h3>
              <p className="relative z-10 mt-1.5 max-w-[48ch] text-[11px] leading-snug text-[#475569] sm:mt-2.5 sm:text-sm sm:leading-relaxed lg:text-[0.95rem]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 6-Step Project Workflow */}
      <section className="!mt-14 rounded-3xl border border-[#DCE6EF] bg-[#F6F8FB] px-5 py-10 sm:!mt-16 sm:px-8 sm:py-12 lg:!mt-20 lg:px-12 lg:py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="mx-auto text-center text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
            Art Media Pvt Ltd Digital
          </p>
          <h2 className="mx-auto mt-2 text-center font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl lg:text-[2.35rem]">
            Our Project <span className="italic text-[#0EA5E9]">Workflow</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-relaxed text-[#475569] sm:text-base">
            Promoting brands across email, social media, search, web-based
            advertising, and rich media through a clear, repeatable workflow
            built for measurable outcomes
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-6 lg:gap-0">
          {workflowSteps.map((step, idx) => {
            const isBlue = step.tone === "blue";
            return (
              <li
                key={step.label}
                className="relative flex flex-col items-center justify-center"
              >
                <div
                  className={`relative flex aspect-square w-full max-w-[152px] flex-col items-center justify-center rounded-full border-2 p-4 text-center shadow-sm transition-transform duration-300 hover:scale-105 ${
                    isBlue
                      ? "border-[#1469b3]/30 bg-gradient-to-br from-[#1A73C4] to-[#0E4D8A] text-white"
                      : "border-[#1469b3]/25 bg-gradient-to-br from-white via-[#F0F7FF] to-[#D6E9FC] text-[#0E4D8A]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.2em] ${
                      isBlue ? "text-[#DCEEFF]" : "text-[#1469b3]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="mt-1 font-display text-xs font-extrabold uppercase leading-tight tracking-[0.06em] sm:text-sm">
                    {step.label}
                  </span>
                </div>

                {idx < workflowSteps.length - 1 ? (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-2.5 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white p-0.5 text-[#1469b3] shadow-sm lg:block"
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </section>

      {/* Explore Digital Marketing Categories (matching Transit Media Gallery) */}
      <section className="!mt-14 sm:!mt-16 lg:!mt-20">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
          Explore digital categories
        </h2>
        <p className="mt-2.5 text-sm text-[#36556d] sm:text-base">
          Select any category card below to inspect our digital capabilities
        </p>
        <TransitCategoryGallery categories={visibleCategories} />
      </section>
    </PageFrame>
  );
}
