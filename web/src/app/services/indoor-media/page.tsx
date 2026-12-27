import { managedGalleries, managedCategory } from "@/services/galleryContent";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  TransitCategoryGallery,
  type TransitCategory,
} from "@/components/home/TransitCategoryGallery";
import { services } from "@/data/catalogue";

const indoorItem = services.find((entry) => entry.slug === "indoor-media")!;

const indoorCategories: TransitCategory[] = [
  {
    id: "elevator-lift-lobby",
    title: "Elevator & Lift Lobby Screens",
    subtitle: "High-dwell digital screens positioned beside residential and commercial lifts",
    coverSrc: "/media/indoor/indoor-lift-bodyshop.webp",
    coverAlt: "Digital lift lobby screen - The Body Shop",
    photos: [
      {
        id: "indoor-lift-bodyshop",
        title: "Passenger Lift Screen - The Body Shop",
        imageSrc: "/media/indoor/indoor-lift-bodyshop.webp",
        imageAlt: "The Body Shop digital advertising display beside passenger lift",
        caption: "Lift Lobby Digital Screen - The Body Shop promotional campaign",
      },
      {
        id: "indoor-lift-benecare",
        title: "Lift Lobby Screen - Benecare Hospital",
        imageSrc: "/media/indoor/indoor-lift-benecare.webp",
        imageAlt: "Benecare Hospital digital screen installed beside residential elevator",
        caption: "Elevator Lobby Digital Screen - Benecare Hospital campaign",
      },
    ],
  },
  {
    id: "digital-standees-lobbies",
    title: "Digital Lobby Standees",
    subtitle: "Freestanding eye-level digital totems inside residential, retail, and corporate lobbies",
    coverSrc: "/media/indoor/indoor-standee-franklin.webp",
    coverAlt: "Digital standee - Franklin Templeton Mutual Fund",
    photos: [
      {
        id: "indoor-standee-franklin",
        title: "Digital Standee - Franklin Templeton Mutual Fund",
        imageSrc: "/media/indoor/indoor-standee-franklin.webp",
        imageAlt: "Franklin Templeton Mutual Fund digital standee display in marble lobby",
        caption: "Digital Lobby Standee - Franklin Templeton #BeNonStop SIP campaign",
      },
      {
        id: "indoor-corporate-lobby",
        title: "Corporate Tower Lobby Totem",
        imageSrc: "/media/indoor/indoor-corporate-lobby.webp",
        imageAlt: "Freestanding LED advertising totem in modern corporate office lobby",
        caption: "Corporate Lobby Media - High-visibility digital totems near elevator bays",
      },
    ],
  },
  {
    id: "mall-atriums",
    title: "Shopping Mall Atriums",
    subtitle: "Suspended LED banners, escalator wraps, and landmark atrium displays in prime retail hubs",
    coverSrc: "/media/indoor/indoor-mall-atrium.webp",
    coverAlt: "Luxury shopping mall atrium with suspended vertical LED banners",
    photos: [
      {
        id: "indoor-mall-atrium",
        title: "Atrium Hanging LED Banners",
        imageSrc: "/media/indoor/indoor-mall-atrium.webp",
        imageAlt: "Contemporary mall atrium showcasing vertical cobalt-blue LED banners",
        caption: "Shopping Mall Atriums - Multi-level suspended digital banners with high footfall visibility",
      },
    ],
  },
  {
    id: "multiplex-cinema",
    title: "Multiplex & Cinema Foyers",
    subtitle: "Backlit poster totems and curved LED walls reaching engaged entertainment audiences",
    coverSrc: "/media/indoor/indoor-cinema-foyer.webp",
    coverAlt: "Contemporary multiplex cinema foyer with digital LED wall",
    photos: [
      {
        id: "indoor-cinema-foyer",
        title: "Cinema Lobby Digital Wall & Totems",
        imageSrc: "/media/indoor/indoor-cinema-foyer.webp",
        imageAlt: "Modern cinema foyer with backlit digital poster totems and curved LED screen",
        caption: "Multiplex & Cinema Foyers - High-attention branding during peak pre-show dwell time",
      },
    ],
  },
  {
    id: "food-courts-retail",
    title: "Food Courts & Retail Concourses",
    subtitle: "Pillar-mounted displays and dining concourse totems capturing extended dwell times",
    coverSrc: "/media/indoor/indoor-food-court.webp",
    coverAlt: "Shopping mall food court concourse with pillar digital screens",
    photos: [
      {
        id: "indoor-food-court",
        title: "Dining Concourse Digital Displays",
        imageSrc: "/media/indoor/indoor-food-court.webp",
        imageAlt: "Modern mall food court featuring pillar-mounted screens and backlit totems",
        caption: "Food Courts & Retail Concourses - Sustained brand visibility where shoppers dine and relax",
      },
    ],
  },
];

export const metadata = {
  title: indoorItem.title,
  description: indoorItem.intro,
  alternates: { canonical: "/services/indoor-media" },
};

export default async function IndoorMediaPage() {
  const managed = await managedGalleries("indoor-media");
  const visibleCategories = indoorCategories.map(category => managedCategory(category, managed?.find(section => section.id === "indoor-media:" + category.id))).filter(category => category.photos.length);
  return (
    <PageFrame
      title={indoorItem.title}
      intro={indoorItem.intro}
      parent={{ label: "Services", href: "/services" }}
      heroImageSrc="/media/indoor/indoor-hero-banner.webp"
      heroTheme="light"
    >
      <section className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 pt-4 sm:pb-14 sm:pt-6 lg:grid-cols-12 lg:gap-16 lg:pb-16 lg:pt-8">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
            />
            <span>Indoor Media Network</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.85rem]">
            Planning your campaign
            <span className="mt-1 block italic text-[#0EA5E9]">
              across indoor touchpoints
            </span>
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
            From residential elevator screens and lobby digital standees to
            shopping mall atriums, multiplex foyers, and dining concourses - our
            indoor media network puts your brand in front of captive audiences
            with sustained dwell time
          </p>
          <div className="mt-7 [&_a]:!no-underline">
            <ArrowFillButton
              btnText="Plan a campaign"
              href={`/contact?service=${encodeURIComponent(indoorItem.title)}`}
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

      <section className="!mt-12 sm:!mt-14 lg:!mt-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
          Explore indoor categories
        </h2>
        <p className="mt-2.5 text-sm text-[#36556d] sm:text-base">
          Select any category card below to open its full campaign gallery
        </p>
        <TransitCategoryGallery categories={visibleCategories} />
      </section>
    </PageFrame>
  );
}
