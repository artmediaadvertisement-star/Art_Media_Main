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
    bgClass: "bg-gradient-to-br from-white via-[#F0F7FF] to-[#D6E9FC]",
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
          className="font-display mt-2 text-2xl font-extrabold leading-tight tracking-tight text-[#0E4D8A] sm:mt-3 sm:text-4xl lg:text-[2.85rem]"
        >
          Our Core <span className="italic text-[#0EA5E9]">Strengths</span>
        </h2>
      </motion.div>

      {/* Full-Width 3-Panel Contrast Band */}
      <div className="grid w-full grid-cols-1 md:grid-cols-3">
        {strengths.map(({ index, title, description, icon: Icon, bgClass }, idx) => {
          const isLight = idx === 1;
          return (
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
            className={`group relative flex min-h-0 flex-col items-center justify-center overflow-hidden px-5 py-7 text-center sm:px-8 sm:py-10 md:min-h-[300px] lg:min-h-[360px] lg:px-12 lg:py-14 ${isLight ? "text-[#0E4D8A]" : "text-white"} ${bgClass}`}
          >
            {/* Giant subtle index watermark */}
            <span
              aria-hidden="true"
              className={`pointer-events-none select-none absolute -bottom-5 right-4 font-display text-[6.5rem] font-black leading-none tracking-tighter transition-transform duration-500 group-hover:-translate-y-2 sm:text-[8rem] ${isLight ? "text-[#1469b3]/[0.07]" : "text-white/[0.06]"}`}
            >
              {index}
            </span>

            {/* Crisp Icon Badge */}
            <div className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-sm transition-all duration-300 group-hover:scale-110 sm:h-14 sm:w-14 sm:rounded-2xl ${isLight ? "border-[#1469b3]/20 bg-[#EEF5FC] text-[#1469b3] group-hover:bg-[#1469b3] group-hover:text-white" : "border-white/25 bg-white/10 text-white group-hover:bg-white group-hover:text-[#1469b3]"}`}>
              <Icon className="h-5 w-5 sm:h-7 sm:w-7" aria-hidden="true" />
            </div>

            <h3 className={`relative z-10 mt-3.5 font-display text-base font-extrabold uppercase tracking-[0.12em] sm:mt-6 sm:text-xl sm:tracking-[0.14em] ${isLight ? "text-[#0E4D8A]" : "text-white"}`}>
              {title}
            </h3>

            <div
              aria-hidden="true"
              className={`relative z-10 mt-2 h-[2px] w-8 rounded-full transition-all duration-300 group-hover:w-20 sm:mt-3 sm:w-10 ${isLight ? "bg-[#1469b3]" : "bg-[#BAE6FD]"}`}
            />

            <p className={`relative z-10 mt-2.5 max-w-[38ch] text-xs leading-relaxed sm:mt-4 sm:text-[0.95rem] ${isLight ? "text-[#36556d]" : "text-white/88"}`}>
              {description}
            </p>
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}
