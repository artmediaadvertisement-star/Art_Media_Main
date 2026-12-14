import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  accentWord,
  description,
  theme = "light",
  align = "left",
  action,
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCentered = align === "center";

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCentered
          ? "items-center text-center max-w-3xl mx-auto"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "space-y-3" : "max-w-2xl space-y-3"}>
        <div
          className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
            isDark ? "text-[#93C5FD]" : "text-[#1668B2]"
          }`}
        >
          <span
            className={`inline-block h-1.5 w-1.5 rounded-full ${
              isDark ? "bg-[#93C5FD]" : "bg-[#1668B2]"
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </div>
        <h2
          className={`font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12] ${
            isDark ? "text-white" : "text-[#0A0A0A]"
          }`}
        >
          {title}
          {accentWord ? (
            <>
              {" "}
              <span
                className={`font-serif-accent font-normal italic ${
                  isDark ? "text-[#93C5FD]" : "text-[#1668B2]"
                }`}
              >
                {accentWord}
              </span>
            </>
          ) : null}
        </h2>
        {description ? (
          <p
            className={`text-base leading-relaxed sm:text-[1.0625rem] ${
              isDark ? "text-slate-300" : "text-[#4B5563]"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
