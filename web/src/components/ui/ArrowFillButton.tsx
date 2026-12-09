"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { ArrowRight } from "lucide-react";

const DEFAULT_HREF = "#";
const COMPACT_LAYOUT_BREAKPOINT = 1280;
const ANIMATION_DURATION_MS = 450;

function subscribeCompactLayout(callback: () => void) {
  const mediaQuery = window.matchMedia(
    `(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`
  );
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getClientCompactLayout(): boolean {
  return window.matchMedia(`(max-width: ${COMPACT_LAYOUT_BREAKPOINT - 1}px)`)
    .matches;
}

function getServerCompactLayout(): boolean {
  return false;
}

export interface ArrowFillButtonOwnProps {
  btnText?: string;
  href?: string;
  className?: string;
  bgColor?: string;
  borderColor?: string;
  textColor?: string;
  fillBgColor?: string;
  fillTextColor?: string;
  hoverFillBgColor?: string;
  hoverFillTextColor?: string;
  arrowColor?: string;
  hoverArrowColor?: string;
}

export type ArrowFillButtonProps = ArrowFillButtonOwnProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof ArrowFillButtonOwnProps>;

export function ArrowFillButton({
  btnText = "Hover Me",
  href = DEFAULT_HREF,
  className = "",
  bgColor = "#1668B2",
  borderColor,
  textColor = "#FFFFFF",
  fillBgColor = "#FFFFFF",
  fillTextColor = "#10518C",
  hoverFillBgColor = "#FFFFFF",
  hoverFillTextColor = "#10518C",
  arrowColor,
  hoverArrowColor,
  ...props
}: ArrowFillButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const releaseTimeoutRef = useRef<number | null>(null);

  const isCompactLayout = useSyncExternalStore(
    subscribeCompactLayout,
    getClientCompactLayout,
    getServerCompactLayout
  );

  const usesUtilityBackground =
    className.includes("bg-") ||
    className.includes("from-") ||
    className.includes("via-") ||
    className.includes("to-");

  useEffect(() => {
    return () => {
      if (releaseTimeoutRef.current) {
        window.clearTimeout(releaseTimeoutRef.current);
      }
    };
  }, []);

  const clearPressedState = () => {
    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
    }

    releaseTimeoutRef.current = window.setTimeout(() => {
      setIsPressed(false);
      releaseTimeoutRef.current = null;
    }, ANIMATION_DURATION_MS);
  };

  const handlePointerDown = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerDown?.(event);

    if (!isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    if (releaseTimeoutRef.current) {
      window.clearTimeout(releaseTimeoutRef.current);
      releaseTimeoutRef.current = null;
    }

    setIsPressed(true);
  };

  const handlePointerUp = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerUp?.(event);

    if (!isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    clearPressedState();
  };

  const handlePointerCancel = (event: PointerEvent<HTMLAnchorElement>) => {
    props.onPointerCancel?.(event);

    if (!isCompactLayout || event.pointerType === "mouse") {
      return;
    }

    clearPressedState();
  };

  const resolvedBorder = borderColor ?? bgColor;

  return (
    <a
      href={href}
      {...props}
      data-pressed={isPressed ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className={`group relative inline-flex h-12 w-fit min-w-fit max-w-none cursor-pointer items-center justify-center overflow-hidden rounded-full border border-(--btn-border) pl-6 pr-[calc(var(--icon-circle)+var(--icon-right)+14px)] whitespace-nowrap text-sm font-bold leading-none shadow-lg [text-rendering:geometricPrecision] [--icon-circle:36px] [--icon-right:6px] [--circle-inset-y:calc((100%-var(--icon-circle))/2)] sm:h-[52px] sm:pl-7 sm:pr-[calc(var(--icon-circle)+var(--icon-right)+16px)] sm:text-[15px] sm:[--icon-circle:40px] ${
        usesUtilityBackground ? "" : "bg-(--btn-bg)"
      } text-(--btn-text) ${className}`}
      style={
        {
          "--btn-bg": bgColor,
          "--btn-border": resolvedBorder,
          "--btn-text": textColor,
          "--btn-fill-bg": fillBgColor,
          "--btn-fill-text": fillTextColor,
          "--btn-fill-bg-hover": hoverFillBgColor,
          "--btn-fill-text-hover": hoverFillTextColor,
          "--btn-arrow": arrowColor || fillTextColor,
          "--btn-arrow-hover": hoverArrowColor || hoverFillTextColor,
        } as CSSProperties & Record<string, string | number>
      }
    >
      <span className="relative z-10 pb-px">{btnText}</span>

      {/* Expanding circle ink fill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle))] z-20 rounded-full bg-(--btn-fill-bg) transition-all duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:inset-0 group-hover:bg-(--btn-fill-bg-hover) group-data-[pressed=true]:inset-0 group-data-[pressed=true]:bg-(--btn-fill-bg-hover)"
      />

      {/* Revealed high-contrast label */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-center pl-6 pr-[calc(var(--icon-circle)+var(--icon-right)+14px)] text-(--btn-fill-text) [clip-path:inset(var(--circle-inset-y)_var(--icon-right)_var(--circle-inset-y)_calc(100%-var(--icon-right)-var(--icon-circle)))] transition-all duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:text-(--btn-fill-text-hover) group-hover:[clip-path:inset(0_0_0_0)] group-data-[pressed=true]:text-(--btn-fill-text-hover) group-data-[pressed=true]:[clip-path:inset(0_0_0_0)] sm:pl-7 sm:pr-[calc(var(--icon-circle)+var(--icon-right)+16px)]"
      >
        <span className="relative z-10 pb-px whitespace-nowrap">{btnText}</span>
      </div>

      {/* Sliding arrow badge */}
      <span
        className="pointer-events-none absolute right-[var(--icon-right)] top-1/2 z-30 inline-flex h-[var(--icon-circle)] w-[var(--icon-circle)] shrink-0 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full bg-(--btn-fill-bg) text-(--btn-arrow) transition-colors duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:bg-(--btn-fill-bg-hover) group-hover:text-(--btn-arrow-hover) group-data-[pressed=true]:bg-(--btn-fill-bg-hover) group-data-[pressed=true]:text-(--btn-arrow-hover)"
        style={{
          WebkitMaskImage: "-webkit-radial-gradient(white, black)",
          maskImage: "radial-gradient(white, black)",
        }}
        aria-hidden="true"
      >
        <ArrowRight
          className="absolute left-1/2 top-1/2 size-4 origin-center translate-x-[-170%] -translate-y-1/2 scale-0 text-current transition-transform duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:-translate-x-1/2 group-hover:-translate-y-1/2 group-hover:scale-100 group-data-[pressed=true]:-translate-x-1/2 group-data-[pressed=true]:-translate-y-1/2 group-data-[pressed=true]:scale-100"
          strokeWidth={2}
        />
        <ArrowRight
          className="absolute left-1/2 top-1/2 size-4 origin-center -translate-x-1/2 -translate-y-1/2 text-current transition-transform duration-[450ms] ease-[cubic-bezier(0.785,0.135,0.15,0.86)] motion-reduce:transition-none group-hover:translate-x-[70%] group-hover:-translate-y-1/2 group-hover:scale-0 group-data-[pressed=true]:translate-x-[70%] group-data-[pressed=true]:-translate-y-1/2 group-data-[pressed=true]:scale-0"
          strokeWidth={2}
        />
      </span>
    </a>
  );
}

export default ArrowFillButton;
