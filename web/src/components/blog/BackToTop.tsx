"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#DCE6EF] bg-white text-[#081A2E] shadow-md transition-colors hover:border-[#1469b3] hover:bg-[#1469b3] hover:text-white print:hidden"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
