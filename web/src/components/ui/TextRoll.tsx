"use client";

import { useState } from "react";

export type TextRollProps = {
  children: string;
  duration?: number;
  getEnterDelay?: (index: number) => number;
  getExitDelay?: (index: number) => number;
  className?: string;
  active?: boolean;
};

export function TextRoll({
  children,
  duration = 0.45,
  getEnterDelay = (i) => i * 0.055,
  getExitDelay = (i) => i * 0.055 + 0.16,
  className = "",
  active = true,
}: TextRollProps) {
  const [replayCount, setReplayCount] = useState(0);
  const letters = children.split("");

  return (
    <span
      className={`inline-block ${className}`}
      onMouseEnter={() => setReplayCount((c) => c + 1)}
    >
      <style>{`
        @keyframes textRollEnter {
          0% { transform: rotateX(0deg); opacity: 1; }
          100% { transform: rotateX(90deg); opacity: 0; }
        }
        @keyframes textRollExit {
          0% { transform: rotateX(-90deg); opacity: 0; }
          100% { transform: rotateX(0deg); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .text-roll-enter,
          .text-roll-exit {
            animation: none !important;
          }
          .text-roll-enter {
            display: none !important;
          }
          .text-roll-exit {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
      {letters.map((letter, i) => {
        const char = letter === " " ? "\u00A0" : letter;
        return (
          <span
            key={`${replayCount}-${i}`}
            className="relative inline-block [perspective:10000px] [transform-style:preserve-3d]"
            aria-hidden="true"
          >
            {active ? (
              <>
                <span
                  className="text-roll-enter absolute inset-0 inline-block [backface-visibility:hidden] [transform-origin:50%_25%]"
                  style={{
                    animation: `textRollEnter ${duration}s ease-in ${getEnterDelay(i)}s forwards`,
                  }}
                >
                  {char}
                </span>
                <span
                  className="text-roll-exit absolute inset-0 inline-block opacity-0 [backface-visibility:hidden] [transform-origin:50%_100%]"
                  style={{
                    animation: `textRollExit ${duration}s ease-out ${getExitDelay(i)}s forwards`,
                  }}
                >
                  {char}
                </span>
              </>
            ) : null}
            <span className={active ? "invisible" : "inline-block"}>{char}</span>
          </span>
        );
      })}
      <span className="sr-only">{children}</span>
    </span>
  );
}
