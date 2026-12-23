import Link from "next/link";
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
import { ClientsMarqueeSection } from "@/components/home/ClientsMarqueeSection";
import { CoreStrengthsSection } from "@/components/home/CoreStrengthsSection";
import { AwardsPreviewSection } from "@/components/home/AwardsPreviewSection";
import { AnimatedTestimonials } from "@/components/home/AnimatedTestimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { LetsTalkSection } from "@/components/home/LetsTalkSection";

const serviceSlides = [
  {
    id: "ooh-hoardings",
    title: "OOH & Hoardings",
    imageUrl: "/media/ooh-hoardings.webp",
  },
  {
    id: "transit-gantries",
    title: "Transit & Gantries",
    imageUrl: "/media/verticals/transit-gantries.webp",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    imageUrl: "/media/verticals/digital-marketing.mp4",
  },
  {
    id: "events-experiences",
    title: "Events & Activations",
    imageUrl: "/media/verticals/events-activations-optimized.webp",
  },
  {
    id: "entertainment-media",
    title: "Entertainment Media",
    imageUrl: "/media/verticals/vertical-entertainment.webp",
  },
];

export function HomePageClient() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0A0A0A]">

      <main className="min-w-0 flex-1 overflow-x-clip">
        <HeroSection />
        <HeritageStatsSection />
        <AboutPreviewSection />
        <section
          aria-labelledby="all-services-heading"
          className="responsive-services-section flex min-h-[calc(100svh-80px)] w-full flex-col justify-center bg-[#F6F8FB]/70 py-8 sm:py-10 lg:min-h-[calc(100svh-84px)] lg:py-6 xl:py-8"
        >
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading
              align="center"
              eyebrow="Our Services"
              title="Explore All"
              accentWord="Services"
              description="Explore outdoor, digital, events and entertainment media."
            />

            <HoverSlider
              slideCount={serviceSlides.length}
              className="responsive-desktop-interaction mt-7 grid items-center gap-6 sm:mt-8 sm:gap-8 lg:mt-6 lg:grid-cols-12 lg:gap-10 xl:mt-10"
            >
              <div className="flex flex-col space-y-3 sm:space-y-4 lg:col-span-7 lg:space-y-3.5 xl:space-y-4">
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

              <HoverSliderImageWrap className="mx-auto aspect-[7/5] w-full max-w-[490px] overflow-hidden rounded-2xl bg-[#F6F8FB] lg:col-span-5 lg:mx-0 lg:justify-self-end">
                {serviceSlides.map((slide, index) => (
                  <HoverSliderImage
                    key={slide.id}
                    index={index}
                    imageUrl={slide.imageUrl}
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="size-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                ))}
              </HoverSliderImageWrap>
            </HoverSlider>
            <div className="responsive-touch-only responsive-touch-grid mt-7">
              {serviceSlides.map((slide) => (
                <Link key={slide.id} href="/services">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={slide.imageUrl.endsWith(".mp4") ? "/media/verticals/vertical-digital.webp" : slide.imageUrl} alt="" loading="lazy" decoding="async" />
                  <div><h3>{slide.title}</h3></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CoreStrengthsSection />
        <ClientsMarqueeSection />
        <AwardsPreviewSection />
        <AnimatedTestimonials />
        <FaqSection />
        <LetsTalkSection />
      </main>
    </div>
  );
}
