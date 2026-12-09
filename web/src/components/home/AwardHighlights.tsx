"use client";
import { useRef, useState } from "react";
import { awards } from "@/data/catalogue";

export function AwardHighlights() {
  const [index, setIndex] = useState(0);
  const startX = useRef(0);
  const award = awards[index];
  const move = (step: number) => setIndex(current => (current + step + awards.length) % awards.length);
  return (
    <section className="content-card" aria-label="Recognition highlights"
      onKeyDown={event => {
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
      }}
      onTouchStart={event => { startX.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        const distance = event.changedTouches[0].clientX - startX.current;
        if (Math.abs(distance) > 45) move(distance > 0 ? -1 : 1);
      }}>
      <div aria-live="polite">
        <small>{award.year} · {award.issuer}</small>
        <h2>{award.title}</h2>
      </div>
      <div className="link-row">
        <button className="consent-switch" onClick={() => move(-1)}>Previous award</button>
        <button className="consent-switch" onClick={() => move(1)}>Next award</button>
      </div>
    </section>
  );
}
