"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageStatsSection } from "@/components/home/HeritageStatsSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { SolutionsSection, type SolutionPhotos } from "@/components/home/SolutionsSection";
import { MediaFormatsSection } from "@/components/home/MediaFormatsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import type { SolutionVerticalId } from "@/types/site";

export function HomePageClient({ solutionPhotos }: { solutionPhotos: SolutionPhotos }) {
  const [activeVertical, setActiveVertical] = useState<SolutionVerticalId>(
    "outdoor-advertising"
  );
  const [inquiryVertical, setInquiryVertical] = useState<
    SolutionVerticalId | "integrated-360"
  >("outdoor-advertising");

  const handleSelectVertical = (id: SolutionVerticalId) => {
    setActiveVertical(id);
    setInquiryVertical(id);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">

      <main className="flex-1">
        <HeroSection />
        <HeritageStatsSection />
        <AboutPreviewSection />
        <SolutionsSection
          photos={solutionPhotos}
          activeVertical={activeVertical}
          onSelectVertical={handleSelectVertical}
          onInquireVertical={handleSelectVertical}
        />
        <div className="page-width py-10"><Link className="action-link" href="/services">Explore all advertising services ↗</Link></div>
        <section className="page-width py-10" aria-labelledby="featured-campaigns">
          <h2 id="featured-campaigns" className="mb-5 text-3xl font-bold">Media in the field</h2>
          <div className="content-grid">
            {portfolio.slice(0, 3).map(photo => (
              <Link className="content-card" key={photo.id} href={"/portfolio/" + photo.id}>
                <Image src={photo.imageSrc} alt={photo.imageAlt} width={624} height={420}/>
                <small>{photo.categoryLabel}</small>
                <h3>{photo.title}</h3>
              </Link>
            ))}
          </div>
          <Link className="action-link mt-5" href="/portfolio">Explore the full portfolio ↗</Link>
        </section>
        <MediaFormatsSection />
        <section className="page-width py-14"><h2 className="mb-7 text-3xl font-bold">Explore Art Media</h2><div className="content-grid">{[["/portfolio","Portfolio","See placements across city streets and commuter routes."],["/sponsored-events","Event partnerships","Explore IIFA, FICCI and campus collaborations."],["/awards-recognition","Awards & recognition","Read the agency’s recognition archive."]].map(([url,title,copy])=><a key={url} href={url} className="content-card"><h3>{title}</h3><p>{copy}</p></a>)}</div></section>
        <FaqSection />
        <ContactSection
          selectedVertical={inquiryVertical}
          onVerticalChange={setInquiryVertical}
        />
      </main>
    </div>
  );
}
