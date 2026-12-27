"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { faqItems } from "@/data/home";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="bg-white py-10 sm:py-14 lg:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="grid w-full gap-6 px-4 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-16 lg:px-12 xl:px-16">
        {/* Left header column */}
        <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-5">
          <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#1469b3]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-10 shrink-0 rounded-full bg-[#1469b3]"
            />
            <span>FAQ</span>
          </div>
          <h2
            id="faq-heading"
            className="font-display text-3xl font-extrabold leading-tight tracking-tight text-[#0E4D8A] sm:text-4xl lg:text-[2.75rem]"
          >
            Frequently Asked{" "}
            <span className="italic text-[#0EA5E9]">Questions</span>
          </h2>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#475569] sm:text-base">
            Common questions about planning outdoor, transit, indoor, digital,
            and event campaigns with Art Media Pvt Ltd
          </p>
          <p className="pt-1 text-sm text-[#64748B]">
            Can&apos;t find what you&apos;re looking for? Reach out to our{" "}
            <Link
              href="/contact"
              className="font-semibold text-[#1469b3] hover:underline"
            >
              media planning team
            </Link>
          </p>
        </div>

        {/* Right bordered accordion list */}
        <div className="w-full -space-y-px overflow-hidden rounded-xl border border-[#DCE6EF] bg-white shadow-sm lg:col-span-7">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="border-b border-[#DCE6EF] last:border-b-0"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#F6F8FB] sm:gap-4 sm:px-6 sm:py-5"
                >
                  <span className="font-display text-[15px] font-bold leading-6 text-[#081A2E] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#1469b3]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-4 text-xs leading-relaxed text-[#475569] sm:px-6 sm:pb-5 sm:text-[0.95rem]">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
