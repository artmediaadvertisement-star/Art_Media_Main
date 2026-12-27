import { ManagedImg } from "@/components/media/ManagedMedia";
import { managedGalleries } from "@/services/galleryContent";
import type { TrophyAwardItem } from "@/components/awards/AwardsGalleryClient";
import Link from "next/link";
import { AwardsGalleryClient } from "@/components/awards/AwardsGalleryClient";

export const metadata = {
  title: "Awards & Recognition",
  description:
    "Explore Art Media Ads (P) Limited's trophies, industry awards, and official media partner recognitions",
  alternates: { canonical: "/awards-recognition" },
};

export default async function Page() {
  const sections=await managedGalleries("awards");
  const awards=sections?.flatMap(s=>s.images.map(p=>({id:p.id,title:p.title,year:p.awardYear||"Archive",category:p.awardLabel||p.categoryLabel,industry:s.label as TrophyAwardItem["industry"],imageSrc:p.imageSrc,imageAlt:p.imageAlt,isCover:p.id===s.coverId})));
  return (
    <main className="editorial min-h-screen bg-white">
      {/* Full-Bleed Light Hero with full IIFA trophy cleanly visible on the right */}
      <header className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-[#DCEAF6] pt-24 pb-10 sm:min-h-[480px] sm:pt-28 sm:pb-12 lg:min-h-[540px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <ManagedImg
          src="/media/awards/background-awards.webp"
          alt="IIFA official media partner trophy awarded to Art Media Advertising"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[74px] h-[calc(100%-74px)] w-full object-contain object-right-bottom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#EEF5FC] via-[#EEF5FC]/85 to-transparent sm:via-45%"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="max-w-xl">
            <h1 className="font-display text-[clamp(2.25rem,4.8vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#081A2E]">
              Awards &amp;{" "}
              <span className="font-serif-accent font-normal italic text-[#1469b3]">
                Recognition
              </span>
            </h1>

            <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-[#36556d] sm:text-base lg:text-lg">
              A curated gallery of trophies, honours, and official outdoor media
              partner recognitions earned across India and internationally
            </p>
            <div
              aria-hidden="true"
              className="mt-5 h-1 w-14 rounded-full bg-[#1469b3]"
            />
          </div>
        </div>
      </header>

      <div className="w-full px-5 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <AwardsGalleryClient awards={awards} />
      </div>
    </main>
  );
}
