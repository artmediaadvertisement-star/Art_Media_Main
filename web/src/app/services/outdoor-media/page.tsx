import { Suspense } from "react";
import { PageFrame } from "@/components/layout/PageFrame";
import { ArrowFillButton } from "@/components/ui/ArrowFillButton";
import {
  TransitCategoryGallery,
  type TransitCategory,
} from "@/components/home/TransitCategoryGallery";
import { services } from "@/data/catalogue";
import { galleryImages, managedGalleries, managedPhotos } from "@/services/galleryContent";

const outdoorItem = services.find((entry) => entry.slug === "outdoor-media")!;

const DIGITAL_PATTERN = /illuminated|digital|led|screen/i;

export const metadata = {
  title: outdoorItem.title,
  description: outdoorItem.intro,
  alternates: { canonical: "/services/outdoor-media" },
};

const GANTRY_PATTERN = /gantr|overhead|bridge/i;

const fallbackGantriesCategory: TransitCategory = {
  id: "gantries",
  title: "Gantries",
  subtitle:
    "Overhead bridge gantries spanning major arterial highways for unavoidable head-on exposure",
  coverSrc: "/media/ooh-gantries.webp",
  coverAlt: "Overhead highway bridge gantry displaying Art Media Pvt Ltd branding",
  photos: [
    {
      id: "gantry-highway-01",
      title: "Arterial Bridge Gantry",
      imageSrc: "/media/ooh-gantries.webp",
      imageAlt: "Art Media Pvt Ltd overhead bridge gantry spanning an urban highway",
      caption: "Arterial Bridge Gantries — Head-on corridor dominance across major expressways",
    },
    {
      id: "gantry-corridor-02",
      title: "Transit Corridor Gantry",
      imageSrc: "/media/verticals/transit-gantries.webp",
      imageAlt: "Illuminated corridor gantry display over urban road",
      caption: "Corridor Gantry — High-impact overhead framing for daily commuters",
    },
  ],
};

async function OutdoorGallery() {
  const sections = await managedGalleries("outdoor-media");
  if (sections) {
    const categories: TransitCategory[] = sections
      .filter((s) => s.images.length)
      .map((s) => {
        const photos = managedPhotos(s);
        const cover = photos.find((p) => p.id === s.coverId) ?? photos[0];
        const isDigital = s.id.endsWith(":digital");
        const isGantry = s.id.endsWith(":gantries") || GANTRY_PATTERN.test(s.label);
        return {
          id: s.id,
          title: isDigital ? "DOOH" : isGantry ? "Gantries" : "OOH",
          subtitle: isDigital
            ? "High-impact illuminated and digital outdoor displays built for day-and-night visibility"
            : isGantry
              ? "Overhead bridge gantries spanning major arterial highways for unavoidable head-on exposure"
              : "Large-format hoardings, roadside billboards and building-mounted displays across prime corridors",
          coverSrc: cover.imageSrc,
          coverAlt: cover.imageAlt,
          photos,
        };
      });
    const hasGantries = categories.some(
      (c) => c.id.includes("gantries") || GANTRY_PATTERN.test(c.title),
    );
    if (!hasGantries) {
      categories.push(fallbackGantriesCategory);
    }
    return categories.length ? (
      <section className="!mt-12 sm:!mt-14 lg:!mt-16">
        <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
          Explore outdoor categories
        </h2>
        <p className="mt-2.5 text-sm text-[#36556d] sm:text-base">
          Select any category card below to open its full campaign gallery
        </p>
        <TransitCategoryGallery categories={categories} />
      </section>
    ) : null;
  }
  const photos = await galleryImages(outdoorItem.slug);

  const digitalPhotos = photos.filter((photo) =>
    DIGITAL_PATTERN.test(photo.categoryLabel ?? "")
  );
  const gantryPhotos = photos.filter((photo) =>
    GANTRY_PATTERN.test(`${photo.categoryLabel ?? ""} ${photo.title ?? ""}`)
  );
  const staticPhotos = photos.filter(
    (photo) =>
      !DIGITAL_PATTERN.test(photo.categoryLabel ?? "") &&
      !GANTRY_PATTERN.test(`${photo.categoryLabel ?? ""} ${photo.title ?? ""}`)
  );

  const categories: TransitCategory[] = [
    ...(staticPhotos.length > 0
      ? [
          {
            id: "ooh",
            title: "OOH",
            subtitle:
              "Large-format hoardings, roadside billboards and building-mounted displays across prime city corridors",
            coverSrc: staticPhotos[0].imageSrc,
            coverAlt: staticPhotos[0].imageAlt || "OOH outdoor billboard",
            photos: staticPhotos.map((photo) => ({
              id: photo.id,
              title: photo.title,
              imageSrc: photo.imageSrc,
              imageAlt: photo.imageAlt || photo.title,
              caption: photo.summary || photo.categoryLabel || photo.title,
            })),
          },
        ]
      : []),
    ...(digitalPhotos.length > 0
      ? [
          {
            id: "dooh",
            title: "DOOH",
            subtitle:
              "High-impact illuminated and digital outdoor displays built for day-and-night brand visibility",
            coverSrc: digitalPhotos[0].imageSrc,
            coverAlt: digitalPhotos[0].imageAlt || "DOOH digital outdoor billboard",
            photos: digitalPhotos.map((photo) => ({
              id: photo.id,
              title: photo.title,
              imageSrc: photo.imageSrc,
              imageAlt: photo.imageAlt || photo.title,
              caption: photo.summary || photo.categoryLabel || photo.title,
            })),
          },
        ]
      : []),
    gantryPhotos.length > 0
      ? {
          id: "gantries",
          title: "Gantries",
          subtitle:
            "Overhead bridge gantries spanning major arterial highways for unavoidable head-on exposure",
          coverSrc: gantryPhotos[0].imageSrc,
          coverAlt: gantryPhotos[0].imageAlt || "Overhead bridge gantry",
          photos: gantryPhotos.map((photo) => ({
            id: photo.id,
            title: photo.title,
            imageSrc: photo.imageSrc,
            imageAlt: photo.imageAlt || photo.title,
            caption: photo.summary || photo.categoryLabel || photo.title,
          })),
        }
      : fallbackGantriesCategory,
  ];

  return categories.length > 0 ? (
        <section className="!mt-12 sm:!mt-14 lg:!mt-16">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#0E4D8A] sm:text-3xl">
            Explore outdoor categories
          </h2>
          <p className="mt-2.5 text-sm text-[#36556d] sm:text-base">
            Select any category card below to open its full campaign gallery
          </p>
          <TransitCategoryGallery categories={categories} />
        </section>
  ) : null;
}

export default function OutdoorMediaPage() {
  return (
    <PageFrame
      title={outdoorItem.title}
      intro={outdoorItem.intro}
      parent={{ label: "Services", href: "/services" }}
      heroImageSrc="/media/outdoor-banner.webp"
      heroTheme="light"
    >
      <section className="grid grid-cols-1 items-center gap-10 border-b border-slate-200/80 pb-12 pt-4 sm:pb-14 sm:pt-6 lg:grid-cols-12 lg:gap-16 lg:pb-16 lg:pt-8">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1469b3]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
            />
            <span>Our Project Gallery</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.85rem]">
            Making Brands Visible
            <span className="mt-1 block italic text-[#0EA5E9]">
              Across the City
            </span>
          </h2>
        </div>
        <div className="lg:col-span-6">
          <p className="text-base leading-relaxed text-[#36556d] sm:text-[1.05rem]">
            From iconic hoardings and billboards to large-format displays, our
            outdoor media creates powerful brand impact across Mumbai&apos;s
            most frequented routes and landmarks
          </p>
          <div className="mt-7 [&_a]:!no-underline">
            <ArrowFillButton
              btnText="Plan a campaign"
              href={`/contact?service=${encodeURIComponent(outdoorItem.title)}`}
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

      <Suspense fallback={<section className="!mt-12 sm:!mt-14 lg:!mt-16" aria-busy="true"><div className="h-48 animate-pulse rounded-2xl bg-slate-100" /></section>}>
        <OutdoorGallery />
      </Suspense>
    </PageFrame>
  );
}
