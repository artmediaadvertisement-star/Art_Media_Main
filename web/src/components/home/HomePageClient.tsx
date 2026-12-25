import { HeroSection } from "@/components/home/HeroSection";
import { HeritageStatsSection } from "@/components/home/HeritageStatsSection";
import { ServicesMergedShowcase } from "@/components/home/ServicesMergedShowcase";
import { CoreStrengthsSection } from "@/components/home/CoreStrengthsSection";
import { ClientsMarqueeSection } from "@/components/home/ClientsMarqueeSection";
import { AwardsPreviewSection } from "@/components/home/AwardsPreviewSection";
import { AnimatedTestimonials } from "@/components/home/AnimatedTestimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { LetsTalkSection } from "@/components/home/LetsTalkSection";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function HomePageClient() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">
      <main className="min-w-0 flex-1 overflow-x-clip">
        <HeroSection />
        <HeritageStatsSection />
        <ServicesMergedShowcase />
        <CoreStrengthsSection />
        <ScrollReveal>
          <ClientsMarqueeSection />
        </ScrollReveal>
        <ScrollReveal>
          <AwardsPreviewSection />
        </ScrollReveal>
        <ScrollReveal>
          <AnimatedTestimonials />
        </ScrollReveal>
        <ScrollReveal>
          <FaqSection />
        </ScrollReveal>
        <LetsTalkSection />
      </main>
    </div>
  );
}
