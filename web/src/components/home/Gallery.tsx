"use client";

import { useRef, useState } from "react";

type Photo = { imageSrc: string; imageAlt: string; title: string };

export function Gallery({ photos, initial = 0 }: { photos: Photo[]; initial?: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const media = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState({ index: initial, previous: initial, revision: 0 });
  const photo = photos[frame.index];
  const previous = photos[frame.previous];
  const canMove = photos.length > 1;

  function move(by: number) {
    if (!canMove) return;
    setFrame(({ index, revision }) => ({
      index: (index + by + photos.length) % photos.length,
      previous: index,
      revision: revision + 1,
    }));
  }

  function release() {
    touch.current = null;
    media.current?.removeAttribute("data-held");
    media.current?.style.removeProperty("--drag-x");
  }

  if (!photo) return null;

  return (
    <>
      <button className="primary" onClick={() => dialog.current?.showModal()}>View gallery</button>
      <dialog className="lightbox" ref={dialog} aria-label="Placement gallery"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
        }}>
        <div className="gallery-media" ref={media}
          onTouchStart={(event) => {
            if (!canMove || event.touches.length !== 1) { release(); return; }
            touch.current = event.touches[0].clientX;
            media.current?.setAttribute("data-held", "");
          }}
          onTouchMove={(event) => {
            if (touch.current === null || event.touches.length !== 1) return;
            const distance = event.touches[0].clientX - touch.current;
            const magnitude = Math.abs(distance);
            const offset = Math.min(magnitude, 64) + Math.min(28, Math.max(0, magnitude - 64) * .18);
            media.current?.style.setProperty("--drag-x", `${Math.sign(distance) * offset}px`);
          }}
          onTouchCancel={release}
          onTouchEnd={(event) => {
            if (touch.current === null) return;
            const distance = event.changedTouches[0].clientX - touch.current;
            release();
            if (Math.abs(distance) > 55) move(distance > 0 ? -1 : 1);
          }}>
          {frame.previous !== frame.index && <img src={previous.imageSrc} alt="" aria-hidden="true" />}
          <img key={frame.revision} src={photo.imageSrc} alt={photo.imageAlt} />
        </div>
        <div className="link-row">
          {canMove && <button onClick={() => move(-1)}>Previous</button>}
          <p aria-live="polite">{photo.title} ({frame.index + 1}/{photos.length})</p>
          {canMove && <button onClick={() => move(1)}>Next</button>}
          <button autoFocus onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
