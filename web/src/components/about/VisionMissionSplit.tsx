"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Target } from "lucide-react";

export function VisionMissionSplit() {
  const [hovered, setHovered] = useState<"vision" | "mission" | null>(null);

  return (
    <section className="relative z-10 !mt-0 bg-[#F6F8FB] py-10 sm:py-16 lg:py-20">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid overflow-hidden rounded-2xl border border-[#DCE6EF] shadow-[0_24px_60px_-28px_rgba(8,26,46,0.35)] sm:rounded-[2rem] md:flex md:min-h-[420px]"
          onMouseLeave={() => setHovered(null)}
        >
          {/* Left: Our Vision (Deep Night Canvas) */}
          <motion.article
            onMouseEnter={() => setHovered("vision")}
            animate={{
              flexGrow:
                hovered === "vision" ? 1.18 : hovered === "mission" ? 0.86 : 1,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-1 flex-col justify-between overflow-hidden bg-[#081A2E] p-6 text-white sm:p-11 lg:p-14"
          >
            {/* Ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#38BDF8]/20 blur-3xl transition-transform duration-700 group-hover:scale-125"
            />

            {/* Giant architectural watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-4 -right-2 font-display text-[5.25rem] font-black leading-none tracking-tighter text-white/[0.045] transition-transform duration-700 group-hover:-translate-y-2 sm:-bottom-6 sm:-right-3 sm:text-[9.5rem]"
            >
              01
            </span>

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7DD3FC] backdrop-blur-sm sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Purpose Forward
              </span>
            </div>

            <div className="relative z-10 mt-6 max-w-[44ch] sm:mt-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Our{" "}
                <span className="font-serif-accent font-normal italic text-[#38BDF8]">
                  Vision
                </span>
              </h2>
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-12 bg-[#38BDF8] transition-all duration-500 group-hover:w-24 sm:mt-4 sm:w-14"
              />
              <p className="mt-4 text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
                To be a leading force in the outdoor media industry, redefining
                brand visibility through innovation, technology and impactful
                advertising experiences
              </p>
            </div>
          </motion.article>

          {/* Right: Our Mission (Electric Brand Blue Canvas) */}
          <motion.article
            onMouseEnter={() => setHovered("mission")}
            animate={{
              flexGrow:
                hovered === "mission" ? 1.18 : hovered === "vision" ? 0.86 : 1,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1469b3] via-[#125DA0] to-[#0C4275] p-6 text-white sm:p-11 lg:p-14"
          >
            {/* Ambient light */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/15 blur-3xl transition-transform duration-700 group-hover:scale-125"
            />

            {/* Giant architectural watermark */}
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-4 -right-2 font-display text-[5.25rem] font-black leading-none tracking-tighter text-white/[0.08] transition-transform duration-700 group-hover:-translate-y-2 sm:-bottom-6 sm:-right-3 sm:text-[9.5rem]"
            >
              02
            </span>

            <div className="relative z-10 flex items-center justify-between md:justify-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                How We Deliver
              </span>
            </div>

            <div className="relative z-10 mt-6 max-w-[44ch] sm:mt-10">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                Our{" "}
                <span className="font-serif-accent font-normal italic text-[#BAE6FD]">
                  Mission
                </span>
              </h2>
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-12 bg-white/85 transition-all duration-500 group-hover:w-24 sm:mt-4 sm:w-14"
              />
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:mt-5 sm:text-lg">
                To deliver strategic, creative and reliable advertising
                solutions that maximise brand visibility, strengthen audience
                engagement and create lasting value for our partners
              </p>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
