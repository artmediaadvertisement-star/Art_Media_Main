"use client";

import { faqItems } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HoverRevealCards, type CardItem } from "@/components/ui/HoverRevealCards";

const faqVisuals: Record<string, { subtitle: string; imageUrl: string }> = {
  verticals: {
    subtitle: "01 · Verticals",
    imageUrl: "/media/faq/faq-01.webp",
  },
  "pan-india": {
    subtitle: "02 · Footprint",
    imageUrl: "/media/faq/faq-02.webp",
  },
  deals: {
    subtitle: "03 · Commercials",
    imageUrl: "/media/faq/faq-03.webp",
  },
  proposal: {
    subtitle: "04 · Proposals",
    imageUrl: "/media/faq/faq-04.webp",
  },
  execution: {
    subtitle: "05 · Execution",
    imageUrl: "/media/faq/faq-05.webp",
  },
  planning: {
    subtitle: "06 · Planning",
    imageUrl: "/media/faq/faq-06.webp",
  },
};

const fallbackImages = [
  "/media/ooh-hoardings.webp",
  "/media/ooh-gantries.webp",
  "/media/ooh-bus-shelter.webp",
  "/media/ooh-pole-kiosks.webp",
  "/media/ooh-train-media.webp",
];

const faqCards: CardItem[] = faqItems.map((item, index) => {
  const visual = faqVisuals[item.id];
  return {
    id: item.id,
    title: item.question,
    subtitle: visual?.subtitle ?? `${String(index + 1).padStart(2, "0")} · FAQ`,
    answer: item.answer,
    imageUrl: visual?.imageUrl ?? fallbackImages[index % fallbackImages.length]!,
  };
});

export function FaqSection() {
  return (
    <section id="faq" className="bg-[#F6F8FB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Frequently Asked Questions"
          title="Campaign Planning"
          accentWord="Clarity"
        />
      </div>

      <div className="responsive-desktop-interaction mt-10 w-full">
        <HoverRevealCards items={faqCards} cardClassName="h-96" />
      </div>
      <div className="responsive-touch-only responsive-faq mx-auto mt-8 max-w-3xl px-4 sm:px-6">
        {faqItems.map((item) => (
          <details key={item.id}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
