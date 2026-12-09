"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqItems } from "@/data/home";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" className="page-width home-block home-split" aria-labelledby="faq-title">
      <h2 id="faq-title">Campaign planning FAQ</h2>
      <div className="editorial-rows">
        {faqItems.map((item) => {
          const open = openId === item.id;
          const id = `faq-panel-${item.id}`;
          return (
            <div key={item.id}>
              <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpenId(open ? null : item.id)}>
                {item.question}<Plus size={20} aria-hidden="true" className="disclosure-icon" />
              </button></h3>
              <div className="fold" data-open={open} id={id} inert={!open}>
                <div><p>{item.answer}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
