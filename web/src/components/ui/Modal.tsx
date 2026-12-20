"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  darkSurface?: boolean;
  children: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-2xl",
  darkSurface = false,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="responsive-modal fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="fixed inset-0 bg-[#080D18]/80 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`responsive-modal-panel relative z-10 w-full ${maxWidthClass} overflow-hidden rounded-2xl border shadow-2xl ${
          darkSurface
            ? "border-white/15 bg-[#080D18] text-white"
            : "border-slate-200 bg-white text-[#0A0A0A]"
        }`}
      >
        <div
          className={`flex items-start justify-between gap-4 border-b px-5 py-4 sm:px-6 ${
            darkSurface ? "border-white/10" : "border-slate-100"
          }`}
        >
          <div>
            <h3 id="modal-title" className="font-display text-lg font-bold sm:text-xl">
              {title}
            </h3>
            {subtitle ? (
              <p
                className={`mt-0.5 text-sm ${
                  darkSurface ? "text-slate-300" : "text-[#4B5563]"
                }`}
              >
                {subtitle}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
              darkSurface
                ? "border-white/15 text-slate-300 hover:bg-white/10 hover:text-white"
                : "border-slate-200 text-[#4B5563] hover:bg-slate-100 hover:text-[#0A0A0A]"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="responsive-modal-body max-h-[82vh] overflow-y-auto p-5 sm:p-6">{children}</div>
      </div>
    </div>
  );
}
