"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface ServiceTileItem {
  slug: string;
  title: string;
  intro: string;
  group: string;
  imageSrc: string;
}

export function ServicesGrid({ items }: { items: ServiceTileItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {items.map((service, index) => (
        <motion.div
          key={service.slug}
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{
            duration: 0.55,
            delay: (index % 3) * 0.09,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Link
            href={`/services/${service.slug}`}
            className="group relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0]/80 bg-[#080D18] p-6 text-center shadow-sm !no-underline transition-all duration-500 hover:-translate-y-1 hover:border-[#1469b3]/70 hover:shadow-[0_22px_44px_-16px_rgba(20,105,179,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1469b3]"
          >
            {/* Background photo: blurred at rest, sharp on hover */}
            <Image
              src={service.imageSrc}
              alt={service.title}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover object-center blur-[3.5px] scale-[1.07] transition-all duration-500 ease-out group-hover:blur-0 group-hover:scale-100"
            />

            {/* Dark atmospheric scrim: slightly lighter on hover for clarity */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#080D18]/62 transition-colors duration-500 group-hover:bg-[#080D18]/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080D18]/85 via-[#080D18]/25 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
            />

            {/* Subtle top accent bar on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#1469b3] transition-transform duration-500 ease-out group-hover:scale-x-100"
            />

            {/* Centered bold uppercase title + hover reveal description */}
            <div className="relative z-10 flex max-w-[30ch] flex-col items-center">
              <span className="mb-2 inline-block rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/90 backdrop-blur-sm transition-all duration-300 group-hover:border-[#1469b3]/60 group-hover:bg-[#1469b3]/85">
                {service.group}
              </span>

              <h3 className="font-display text-xl font-extrabold uppercase leading-tight tracking-[0.04em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:text-2xl">
                {service.title}
              </h3>

              <p className="mt-2 max-h-0 overflow-hidden text-xs font-medium leading-relaxed text-white/90 opacity-0 transition-all duration-300 ease-out group-hover:max-h-24 group-hover:opacity-100 sm:text-sm">
                {service.intro}
              </p>

              <span className="mt-2 inline-flex max-h-0 items-center gap-1 overflow-hidden text-xs font-semibold uppercase tracking-[0.12em] text-[#93C5FD] opacity-0 transition-all duration-300 ease-out group-hover:max-h-8 group-hover:opacity-100">
                Explore solution
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
