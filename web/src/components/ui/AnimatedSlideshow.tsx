"use client";

import { ManagedImg } from "@/components/media/ManagedMedia";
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

export interface HoverSliderProps extends React.HTMLAttributes<HTMLDivElement> {
  slideCount?: number;
}

export const HoverSlider = React.forwardRef<
  HTMLDivElement,
  HoverSliderProps
>(({ children, className, slideCount = 0, ...props }, ref) => {
  const [activeSlide, setActiveSlide] = React.useState<number>(0);
  const innerRef = React.useRef<HTMLDivElement | null>(null);
  const hasAutoRolled = React.useRef(false);
  const userInteracted = React.useRef(false);

  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const changeSlide = React.useCallback((index: number) => {
    userInteracted.current = true;
    setActiveSlide(index);
  }, []);

  React.useEffect(() => {
    const el = innerRef.current;
    if (!el || slideCount <= 1 || hasAutoRolled.current) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoRolled.current) {
          hasAutoRolled.current = true;
          observer.disconnect();

          for (let i = 1; i < slideCount; i++) {
            timers.push(
              setTimeout(() => {
                if (!userInteracted.current) setActiveSlide(i);
              }, i * 650),
            );
          }
          timers.push(
            setTimeout(() => {
              if (!userInteracted.current) setActiveSlide(0);
            }, slideCount * 650),
          );
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [slideCount]);

  return (
    <HoverSliderContext.Provider value={{ activeSlide, changeSlide }}>
      <div ref={setRefs} className={className} {...props}>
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
        "relative overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F6F8FB] shadow-lg [&>*]:absolute [&>*]:inset-0 [&>*]:size-full",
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
  const mediaSrc = src ?? imageUrl;
  const isVideo =
    typeof mediaSrc === "string" && /\.(mp4|webm|ogg)(\?.*)?$/i.test(mediaSrc);

  const videoRef = React.useRef<HTMLVideoElement>(null);
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video || !isVisible) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        void video.play().catch(() => {});
      } else video.pause();
    });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, [isVisible]);

  const sharedClassName = cn(
    "block size-full object-contain transition-[clip-path] duration-700 ease-[cubic-bezier(0.33,1,0.68,1)]",
    className,
  );
  const sharedStyle: React.CSSProperties = {
    zIndex: isVisible ? 1 : 0,
    clipPath: isVisible
      ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
      : "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0px)",
    ...style,
  };

  if (isVideo) {
    return (
      <video
        src={mediaSrc}
        aria-label={alt}
        ref={videoRef}
        loop
        muted
        playsInline
        preload="none"
        className={sharedClassName}
        style={sharedStyle}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <ManagedImg
      ref={ref}
      src={mediaSrc}
      alt={alt}
      draggable={false}
      loading="lazy"
      decoding="async"
      className={sharedClassName}
      style={sharedStyle}
      {...props}
    />
  );
});
HoverSliderImage.displayName = "HoverSliderImage";
