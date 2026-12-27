"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Send } from "lucide-react";

export function LetsTalkSection() {
  return (
    <section
      id="contact"
      aria-labelledby="lets-talk-heading"
      className="relative flex min-h-[54svh] w-full flex-col justify-between overflow-hidden bg-[#081A2E] text-white sm:min-h-[62svh] lg:min-h-[78svh]"
    >
      {/* Background image + rich brand blue duotone */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <ManagedImg
        src="/media/services-hero.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#081A2E]/95 via-[#1469b3]/82 to-[#081A2E]/95"
      />

      {/* Animated ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 28, 0], y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-[#38BDF8]/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -24, 0], y: [0, 22, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-32 right-1/4 h-[28rem] w-[28rem] rounded-full bg-white/10 blur-3xl"
      />

      {/* Giant architectural watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(4.5rem,18vw,16rem)] font-black uppercase leading-none tracking-tighter text-white/[0.035]"
      >
        ART MEDIA PVT LTD
      </div>

      {/* Main Centered CTA */}
      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center px-4 py-12 text-center sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#DCEEFF] backdrop-blur-sm"
        >
          Let&apos;s Talk
        </motion.p>

        <motion.h2
          id="lets-talk-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mt-6 max-w-4xl text-[clamp(2.6rem,6.8vw,5.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white"
        >
          Have a{" "}
          <span className="font-serif-accent font-normal italic text-[#BAE6FD]">
            campaign
          </span>{" "}
          in mind?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl"
        >
          Tell us what you want to achieve — we&apos;ll help you make your brand
          stand out across India
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-white px-9 py-4 text-sm font-bold uppercase tracking-wider text-[#081A2E] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EEF5FC] !no-underline sm:text-base"
          >
            <span>Plan Your Campaign</span>
            <Send
              className="h-4 w-4 text-[#1469b3] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5"
              aria-hidden="true"
            />
          </Link>

          <Link
            href="/contact#book"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/35 bg-white/10 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20 !text-white !no-underline sm:text-base"
          >
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span>Schedule a Call</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
