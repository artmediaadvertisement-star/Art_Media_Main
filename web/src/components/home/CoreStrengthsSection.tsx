"use client";

import { motion } from "framer-motion";
import { Globe, MapPin, Rocket } from "lucide-react";

const strengths = [
  {
    index: "01",
    title: "Branding",
    description:
      "We partner with clients to build a distinct name and image in consumers' minds through strategic campaigns and consistent brand themes",
    icon: Rocket,
    bgClass: "bg-[#1469b3]",
  },
  {
    index: "02",
    title: "Awareness",
    description:
      "We create strong market awareness by strategizing outdoor campaigns that anticipate audience reach and deliver results before launch",
    icon: Globe,
    bgClass: "bg-[#081A2E]",
  },
  {
    index: "03",
    title: "Prime Locations",
    description:
      "We hold prominent landmark sites in high-footfall city corridors to spotlight your brand for maximum visibility and measurable impact",
    icon: MapPin,
    bgClass: "bg-[#0F5390]",
  },
];

export function CoreStrengthsSection() {
  return (
    <section
      id="core-strengths"
      aria-labelledby="core-strengths-heading"
      className="w-full overflow-hidden bg-white pt-10 sm:pt-14 lg:pt-20"
    >
      {/* Section Heading */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 flex w-full flex-col items-center px-4 text-center sm:mb-8 sm:px-8 lg:mb-10 lg:px-12 xl:px-16"
      >
        <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
          />
          <span>What Sets Us Apart</span>
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-10 rounded-full bg-[#1469b3]"
          />
        </div>
        <h2
          id="core-strengths-heading"
          className="font-display mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#081A2E] sm:mt-3 sm:text-4xl lg:text-[2.85rem]"
        >
          Our Core <span className="italic text-[#1469b3]">Strengths</span>
        </h2>
      </motion.div>

      {/* Full-Width 3-Panel Contrast Band */}
      <div className="grid w-full grid-cols-1 md:grid-cols-3">
        {strengths.map(({ index, title, description, icon: Icon, bgClass }, idx) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.55,
              delay: idx * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`group relative flex min-h-0 flex-col items-center justify-center overflow-hidden px-5 py-7 text-center text-white sm:px-8 sm:py-10 md:min-h-[300px] lg:min-h-[360px] lg:px-12 lg:py-14 ${bgClass}`}
          >
            {/* Giant subtle index watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-5 right-4 font-display text-[6.5rem] font-black leading-none tracking-tighter text-white/[0.06] transition-transform duration-500 group-hover:-translate-y-2 sm:text-[8rem]"
            >
              {index}
            </span>

            {/* Crisp Icon Badge */}
            <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#1469b3] sm:h-14 sm:w-14 sm:rounded-2xl">
              <Icon className="h-5 w-5 sm:h-7 sm:w-7" aria-hidden="true" />
            </div>

            <h3 className="relative z-10 mt-3.5 font-display text-base font-extrabold uppercase tracking-[0.12em] text-white sm:mt-6 sm:text-xl sm:tracking-[0.14em]">
              {title}
            </h3>

            <div
              aria-hidden="true"
              className="relative z-10 mt-2 h-[2px] w-8 rounded-full bg-[#BAE6FD] transition-all duration-300 group-hover:w-20 sm:mt-3 sm:w-10"
            />

            <p className="relative z-10 mt-2.5 max-w-[38ch] text-xs leading-relaxed text-white/88 sm:mt-4 sm:text-[0.95rem]">
              {description}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
