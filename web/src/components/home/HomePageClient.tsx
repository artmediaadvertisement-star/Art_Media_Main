"use client";

import { useState } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageStatsSection } from "@/components/home/HeritageStatsSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { MediaFormatsSection } from "@/components/home/MediaFormatsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import type { SolutionVerticalId } from "@/types/site";

export function HomePageClient() {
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
          activeVertical={activeVertical}
          onSelectVertical={handleSelectVertical}
          onInquireVertical={handleSelectVertical}
        />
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
