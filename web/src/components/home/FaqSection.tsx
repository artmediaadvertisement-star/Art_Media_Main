"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems } from "@/data/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(faqItems[0]?.id ?? "");

  return (
    <section id="faq" className="bg-[#F6F8FB] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Frequently Asked Questions"
          title="Campaign Planning"
          accentWord="Clarity"
          description="Key answers on Art Media's four verticals, pan-India OOH footprint, and commercial partnership options."
        />

        <div className="mt-10 space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#1668B2]/45 bg-white shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-bold text-[#0A0A0A] sm:text-[1.0625rem]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#1668B2] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen ? (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="border-t border-slate-100 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#4B5563] sm:px-6"
                  >
                    {item.answer}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
