"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

export interface AnimatedFeatureCardProps
  extends Omit<HTMLMotionProps<"div">, "title"> {
  /** The numerical index to display, e.g., "001" */
  index: string;
  /** The tag or category label */
  tag: string;
  /** The main title or heading */
  heading: string;
  /** Supporting description text */
  description: string;
  /** The URL for the central image */
  imageSrc: string;
  /** The color variant which determines the gradient and tag color */
  color: "orange" | "purple" | "blue";
}

const colorVariants = {
  orange: {
    "--feature-color": "hsl(32, 92%, 44%)",
    "--feature-color-light": "hsl(40, 100%, 86%)",
    "--feature-color-dark": "hsl(36, 100%, 95%)",
  },
  purple: {
    "--feature-color": "hsl(258, 78%, 54%)",
    "--feature-color-light": "hsl(258, 100%, 89%)",
    "--feature-color-dark": "hsl(258, 100%, 96%)",
  },
  blue: {
    "--feature-color": "#1668B2",
    "--feature-color-light": "#BFDBFE",
    "--feature-color-dark": "#EEF5FC",
  },
};

export const AnimatedFeatureCard = React.forwardRef<
  HTMLDivElement,
  AnimatedFeatureCardProps
>(({ className, index, tag, heading, description, imageSrc, color, style, ...props }, ref) => {
  const cardStyle = {
    ...colorVariants[color],
    ...style,
  } as React.CSSProperties;

  return (
    <motion.div
      ref={ref}
      style={cardStyle}
      className={cx(
        "relative flex h-[245px] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#DCE6EF] bg-white p-3.5 shadow-[0_12px_32px_-24px_rgba(16,38,56,0.18)] sm:h-[390px] sm:rounded-3xl sm:p-6",
        className
      )}
      whileHover="hover"
      initial="initial"
      variants={{
        initial: {
          y: 0,
          boxShadow: "0 12px 32px -24px rgba(16,38,56,0.18)",
        },
        hover: {
          y: -10,
          boxShadow:
            "0 24px 44px -16px rgba(22,104,178,0.22), 0 10px 18px -10px rgba(16,38,56,0.1)",
        },
      }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      {...props}
    >
      {/* Background Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-65"
        style={{
          background:
            "radial-gradient(circle at 50% 34%, var(--feature-color-light) 0%, transparent 70%)",
        }}
      />

      {/* Index Number */}
      <div className="absolute left-3.5 top-3.5 z-10 font-mono text-xs font-bold tracking-wider text-[#94A3B8] sm:left-6 sm:top-6 sm:text-base">
        {index}
      </div>

      {/* Main Centered 3D Visual */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-3 z-10 flex h-[115px] items-center justify-center sm:top-8 sm:h-[210px]"
        variants={{
          initial: { scale: 1, y: 0 },
          hover: { scale: 1.22, y: -14 },
        }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <ManagedImg
          src={imageSrc}
          alt={heading}
          className="h-24 w-24 object-contain mix-blend-multiply sm:h-44 sm:w-44"
        />
      </motion.div>

      {/* Frosted Content Card */}
      <div className="relative z-20 rounded-xl border border-[#E2EAF2] bg-white/85 p-2.5 backdrop-blur-md sm:rounded-2xl sm:p-4">
        <span
          className="mb-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider sm:mb-2 sm:px-3 sm:py-1 sm:text-[11px]"
          style={{
            backgroundColor: "var(--feature-color-dark)",
            color: "var(--feature-color)",
          }}
        >
          {tag}
        </span>
        <h3 className="font-display text-xs font-bold leading-snug tracking-tight text-[#0E4D8A] sm:text-base">
          {heading}
        </h3>
        <p className="mt-0.5 line-clamp-3 text-[11px] leading-snug text-[#475569] sm:mt-1 sm:line-clamp-none sm:text-xs sm:leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
});

AnimatedFeatureCard.displayName = "AnimatedFeatureCard";
