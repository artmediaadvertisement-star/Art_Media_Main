"use client";

import * as React from "react";

function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

function splitText(text: string) {
  const words = text.split(" ").map((word) => word.concat(" "));
  const characters = words.map((word) => word.split("")).flat(1);
  return { words, characters };
}

interface HoverSliderContextValue {
  activeSlide: number;
  changeSlide: (index: number) => void;
}

const HoverSliderContext = React.createContext<
  HoverSliderContextValue | undefined
>(undefined);

function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext);
  if (context === undefined) {
    throw new Error(
      "useHoverSliderContext must be used within a HoverSlider",
    );
  }
  return context;
}

export const HoverSlider = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  const [activeSlide, setActiveSlide] = React.useState<number>(0);
  const changeSlide = React.useCallback(
    (index: number) => setActiveSlide(index),
    [],
  );
  return (
    <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    </HoverSliderContext.Provider>
  );
});
HoverSlider.displayName = "HoverSlider";

export interface TextStaggerHoverProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  index: number;
}

export const TextStaggerHover = React.forwardRef<
  HTMLSpanElement,
  TextStaggerHoverProps
>(({ text, index, className, onMouseEnter, onFocus, ...props }, ref) => {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const { characters } = splitText(text);
  const isActive = activeSlide === index;

  return (
    <span
      ref={ref}
      tabIndex={0}
      onMouseEnter={(e) => {
        changeSlide(index);
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        changeSlide(index);
        onFocus?.(e);
      }}
      className={cn(
        "relative inline-block origin-bottom overflow-hidden whitespace-nowrap outline-none",
        className,
      )}
      {...props}
    >
      {characters.map((char, charIdx) => {
        const displayChar = char === " " ? "\u00A0" : char;
        const delayMs = charIdx * 22;
        return (
          <span
            key={`${char}-${charIdx}`}
            className="relative inline-block overflow-hidden"
            aria-hidden="true"
          >
            <span
              className="inline-block text-[#0A0A0A]/25 transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              style={{
                transform: isActive ? "translateY(-110%)" : "translateY(0%)",
                transitionDelay: `${delayMs}ms`,
              }}
            >
              {displayChar}
            </span>

            <span
              className="absolute left-0 top-0 inline-block text-[#1668B2] transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
              style={{
                transform: isActive ? "translateY(0%)" : "translateY(110%)",
                transitionDelay: `${delayMs}ms`,
              }}
            >
              {displayChar}
            </span>
          </span>
        );
      })}
      <span className="sr-only">{text}</span>
    </span>
  );
});
TextStaggerHover.displayName = "TextStaggerHover";

export const HoverSliderImageWrap = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "grid overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-lg [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
        className,
      )}
      {...props}
    />
  );
});
HoverSliderImageWrap.displayName = "HoverSliderImageWrap";

export interface HoverSliderImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  index: number;
  imageUrl?: string;
}

export const HoverSliderImage = React.forwardRef<
  HTMLImageElement,
  HoverSliderImageProps
>(({ index, imageUrl, src, alt, className, style, ...props }, ref) => {
  const { activeSlide } = useHoverSliderContext();
  const isVisible = activeSlide === index;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src ?? imageUrl}
      alt={alt}
      draggable={false}
      className={cn(
        "inline-block size-full object-cover align-middle transition-[clip-path] duration-700 ease-[cubic-bezier(0.33,1,0.68,1)]",
        className,
      )}
      style={{
        clipPath: isVisible
          ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
          : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
        ...style,
      }}
      {...props}
    />
  );
});
HoverSliderImage.displayName = "HoverSliderImage";
