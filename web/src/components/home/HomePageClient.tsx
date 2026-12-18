"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { HeroSection } from "@/components/home/HeroSection";
import { HeritageStatsSection } from "@/components/home/HeritageStatsSection";
import { AboutPreviewSection } from "@/components/home/AboutPreviewSection";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
} from "@/components/ui/AnimatedSlideshow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SolutionsSection, type SolutionPhotos } from "@/components/home/SolutionsSection";
import { MediaFormatsSection } from "@/components/home/MediaFormatsSection";
import { ClientsMarqueeSection } from "@/components/home/ClientsMarqueeSection";
import { AwardsPreviewSection } from "@/components/home/AwardsPreviewSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import type { SolutionVerticalId } from "@/types/site";

const serviceSlides = [
  {
    id: "ooh-hoardings",
    title: "OOH & Hoardings",
    imageUrl: "/media/ooh-hoardings.jpg",
  },
  {
    id: "transit-gantries",
    title: "Transit & Gantries",
    imageUrl: "/media/verticals/vertical-ooh.webp",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    imageUrl: "/media/verticals/vertical-digital.webp",
  },
  {
    id: "events-experiences",
    title: "Events & Activations",
    imageUrl: "/media/verticals/vertical-events.webp",
  },
  {
    id: "entertainment-media",
    title: "Entertainment Media",
    imageUrl: "/media/verticals/vertical-entertainment.webp",
  },
];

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
        <section
          aria-labelledby="all-services-heading"
          className="flex min-h-[calc(100svh-84px)] w-full flex-col justify-center bg-[#F6F8FB]/70 py-10 sm:py-12"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              align="center"
              eyebrow="Our Services"
              title="Explore All"
              accentWord="Services"
              description="Hover any service below to preview how we bring brands to life across every touchpoint."
            />

            <HoverSlider className="mt-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="flex flex-col space-y-4 sm:space-y-5 lg:col-span-7">
                {serviceSlides.map((slide, index) => (
                  <Link key={slide.id} href="/services" className="w-fit">
                    <TextStaggerHover
                      index={index}
                      className="font-display cursor-pointer text-xl font-extrabold uppercase tracking-tight sm:text-2xl lg:text-[1.5rem] xl:text-[1.75rem]"
                      text={slide.title}
                    />
                  </Link>
                ))}
              </div>

              <HoverSliderImageWrap className="h-[260px] w-full sm:h-[320px] lg:col-span-5 lg:h-[350px] lg:justify-self-end">
                {serviceSlides.map((slide, index) => (
                  <div key={slide.id} className="size-full">
                    <HoverSliderImage
                      index={index}
                      imageUrl={slide.imageUrl}
                      src={slide.imageUrl}
                      alt={slide.title}
                      className="size-full object-cover"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                ))}
              </HoverSliderImageWrap>
            </HoverSlider>
          </div>
        </section>
        <ClientsMarqueeSection />
        <AwardsPreviewSection />
        <FaqSection />
        <section
          id="contact"
          className="bg-white py-14 sm:py-16 lg:py-20"
          aria-labelledby="lets-talk-heading"
        >
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1668B2] sm:text-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#1668B2]"
              />
              Let&apos;s Talk
            </p>
            <h2
              id="lets-talk-heading"
              className="font-display mt-4 text-4xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl"
            >
              Have a{" "}
              <span className="font-serif-accent font-normal italic text-[#1668B2]">
                campaign
              </span>{" "}
              in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#4B5563] sm:text-xl">
              Tell us what you want to achieve. We&apos;ll help you make your
              brand stand out.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-[#1668B2] px-9 py-4 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#10518C] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1668B2] focus-visible:ring-offset-2"
              >
                <span>Plan Your Campaign</span>
                <Send className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
