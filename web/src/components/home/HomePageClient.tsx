"use client";

import { useState } from "react";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageStatsSection } from "@/components/home/HeritageStatsSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { MediaFormatsSection } from "@/components/home/MediaFormatsSection";
import { CorporatePillarsSection } from "@/components/home/CorporatePillarsSection";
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
      <SiteHeader onSelectVertical={handleSelectVertical} />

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
        <CorporatePillarsSection />
        <FaqSection />
        <ContactSection
          selectedVertical={inquiryVertical}
          onVerticalChange={setInquiryVertical}
        />
      </main>

      <SiteFooter onSelectVertical={handleSelectVertical} />
      <FloatingActions />
    </div>
  );
}
