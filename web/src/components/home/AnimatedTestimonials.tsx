"use client";

import { Quote, Star } from "lucide-react";
import { motion, useAnimation, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface AnimatedTestimonialsProps {
  title?: string;
  accentWord?: string;
  subtitle?: string;
  badgeText?: string;
  testimonials?: Testimonial[];
  autoRotateInterval?: number;
  trustedCompanies?: string[];
  trustedCompaniesTitle?: string;
  className?: string;
}

const defaultTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ananya Kalia",
    role: "Google Review",
    company: "Verified Client",
    content:
      "Had a wonderful experience with Art Media Advertising! Their digital hoardings and outdoor advertising placements provided excellent visibility and great marketing exposure. Really appreciate their support, professionalism, and contribution — their team made the entire campaign effortless from planning to execution. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Snehaal Vishwakarma",
    role: "Google Review",
    company: "Verified Client",
    content:
      "We worked with them for hoardings and corporate event branding — execution was quick and high-quality. The team stayed responsive at every step, coordinated site logistics smoothly, and delivered strong brand visibility right on schedule.",
    rating: 5,
  },
  {
    id: 3,
    name: "Pallavi Patil",
    role: "Google Review",
    company: "Verified Client",
    content:
      "Reliable, transparent and extremely efficient. Highly recommended for outdoor advertising. Their strategic site recommendations and timely campaign updates gave us complete confidence throughout the booking.",
    rating: 5,
  },
  {
    id: 4,
    name: "Arya Raverkar",
    role: "Google Review",
    company: "Verified Client",
    content:
      "We partnered with them for our hoardings and corporate event branding, and they delivered top-notch quality on a fast turnaround. From creative adaptation to final installation, everything looked sharp and made a real impact.",
    rating: 5,
  },
  {
    id: 5,
    name: "Ayush Sinha",
    role: "Google Review",
    company: "Verified Client",
    content:
      "Had a really good experience with Art Media Advertising! The team is friendly, supportive and great at what they do. Smooth coordination, thoughtful planning, and consistent quality work throughout — would definitely recommend them!",
    rating: 5,
  },
];

export function AnimatedTestimonials({
  title = "Trusted by brands that",
  accentWord = "stand out",
  subtitle = "Hear how marketing leaders across real estate, retail, BFSI, and entertainment partner with Art Media for high-impact visibility",
  badgeText = "Client Stories",
  testimonials = defaultTestimonials,
  autoRotateInterval = 6000,
  trustedCompanies = [],
  trustedCompaniesTitle = "Trusted by leading brands across India",
  className = "",
}: AnimatedTestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const controls = useAnimation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  useEffect(() => {
    if (autoRotateInterval <= 0 || testimonials.length <= 1) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, autoRotateInterval);

    return () => window.clearInterval(interval);
  }, [autoRotateInterval, testimonials.length]);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className={`overflow-hidden bg-[#F6F8FB] py-10 sm:py-14 lg:py-24 ${className}`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial="hidden"
          animate={controls}
          variants={containerVariants}
          className="grid w-full grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-16 xl:gap-20"
        >
          {/* Left side: Heading and navigation */}
          <motion.div variants={itemVariants} className="flex flex-col justify-center lg:col-span-5">
            <div className="space-y-5">
              {badgeText ? (
                <div className="inline-flex items-center rounded-full border border-[#DCE6EF] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1469b3] shadow-sm">
                  <Star className="mr-1.5 h-3.5 w-3.5 fill-[#1469b3] text-[#1469b3]" />
                  <span>{badgeText}</span>
                </div>
              ) : null}

              <h2 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:text-4xl md:text-5xl">
                {title}{" "}
                {accentWord ? (
                  <span className="italic text-[#1469b3]">{accentWord}</span>
                ) : null}
              </h2>

              <p className="max-w-[46ch] text-base leading-relaxed text-[#475569] md:text-lg">
                {subtitle}
              </p>

              {/* Google Rating Pill */}
              <div className="inline-flex items-center gap-3 rounded-2xl border border-[#DCE6EF] bg-white px-4 py-2.5 shadow-sm">
                <svg
                  className="h-5 w-5 shrink-0"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.58-5.17 3.58-8.84z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.07 7.94-2.89l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.28v3.11A12 12 0 0 0 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.29 14.3a7.2 7.2 0 0 1 0-4.6V6.59H1.28a12 12 0 0 0 0 10.82l4.01-3.11z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.59l4.01 3.11c.94-2.84 3.59-4.95 6.71-4.95z"
                  />
                </svg>
                <div className="flex flex-col leading-tight">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-sm font-extrabold text-[#081A2E]">
                      4.9
                    </span>
                    <div className="flex items-center gap-0.5" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <span className="text-[11px] font-medium text-[#64748B]">
                    Rated on Google
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      activeIndex === index
                        ? "w-10 bg-[#1469b3]"
                        : "w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]"
                    }`}
                    aria-label={`View testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right side: Testimonial cards */}
          <motion.div
            variants={itemVariants}
            className="relative grid lg:col-span-7"
          >
            {testimonials.map((testimonial, index) => {
              return (
                <motion.div
                  key={testimonial.id}
                  className="col-start-1 row-start-1"
                  initial={{ opacity: 0, x: 40 }}
                  animate={{
                    opacity: activeIndex === index ? 1 : 0,
                    x: activeIndex === index ? 0 : 40,
                    scale: activeIndex === index ? 1 : 0.96,
                  }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    zIndex: activeIndex === index ? 10 : 0,
                    pointerEvents: activeIndex === index ? "auto" : "none",
                  }}
                >
                  <div className="relative flex h-full flex-col rounded-2xl border border-[#DCE6EF] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(8,26,46,0.22)] sm:p-8">
                    <div className="mb-4 flex gap-1.5 sm:mb-5">
                      {Array(testimonial.rating)
                        .fill(0)
                        .map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-amber-400 text-amber-400 sm:h-5 sm:w-5"
                          />
                        ))}
                    </div>

                    <div className="relative mb-4 flex-1 sm:mb-6">
                      <Quote
                        className="absolute -left-2 -top-2 h-7 w-7 rotate-180 text-[#1469b3]/15 sm:h-8 sm:w-8"
                        aria-hidden="true"
                      />
                      <p className="relative z-10 text-sm font-medium leading-relaxed text-[#081A2E] sm:text-base lg:text-lg">
                        &ldquo;{testimonial.content}&rdquo;
                      </p>
                    </div>

                    <div className="my-4 h-px w-full bg-[#E2E8F0]" />

                    <div>
                      <h3 className="font-display text-sm font-bold text-[#081A2E] sm:text-base">
                        {testimonial.name}
                      </h3>
                      <p className="text-xs text-[#64748B] sm:text-sm">
                        {testimonial.company
                          ? `${testimonial.role}, ${testimonial.company}`
                          : testimonial.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Subtle decorative accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -left-5 h-20 w-20 rounded-2xl bg-[#1469b3]/8"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-5 h-20 w-20 rounded-2xl bg-[#1469b3]/8"
            />
          </motion.div>
        </motion.div>

        {/* Optional logo cloud */}
        {trustedCompanies.length > 0 ? (
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={controls}
            className="mt-20 text-center"
          >
            <h3 className="mb-8 text-sm font-medium text-[#64748B]">
              {trustedCompaniesTitle}
            </h3>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
              {trustedCompanies.map((company) => (
                <div
                  key={company}
                  className="font-display text-2xl font-semibold text-[#94A3B8]"
                >
                  {company}
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </div>
    </section>
  );
}
