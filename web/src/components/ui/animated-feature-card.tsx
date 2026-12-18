"use client";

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
        "relative flex h-[390px] w-full flex-col justify-end overflow-hidden rounded-3xl border border-[#DCE6EF] bg-white p-6 shadow-[0_12px_32px_-24px_rgba(16,38,56,0.18)]",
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
      <div className="absolute left-6 top-6 z-10 font-mono text-base font-bold tracking-wider text-[#94A3B8]">
        {index}
      </div>

      {/* Main Centered 3D Visual */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-8 z-10 flex h-[210px] items-center justify-center"
        variants={{
          initial: { scale: 1, y: 0 },
          hover: { scale: 1.22, y: -14 },
        }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
      >
        <img
          src={imageSrc}
          alt={heading}
          className="h-44 w-44 object-contain mix-blend-multiply"
        />
      </motion.div>

      {/* Frosted Content Card */}
      <div className="relative z-20 rounded-2xl border border-[#E2EAF2] bg-white/85 p-4 backdrop-blur-md">
        <span
          className="mb-2 inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
          style={{
            backgroundColor: "var(--feature-color-dark)",
            color: "var(--feature-color)",
          }}
        >
          {tag}
        </span>
        <h3 className="font-display text-base font-bold tracking-tight text-[#0A0A0A]">
          {heading}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-[#475569]">
          {description}
        </p>
      </div>
    </motion.div>
  );
});

AnimatedFeatureCard.displayName = "AnimatedFeatureCard";
