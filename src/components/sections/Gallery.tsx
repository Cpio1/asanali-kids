"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Camera, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ImageIcon, X } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, GALLERY_PREVIEW_COUNT } from "@/config/site";
import { galleryPhotos, type Photo } from "@/lib/media";
import { Sparkle, Star } from "../DecorativeShapes";

/** Чередующиеся мягкие формы плиток. */
const TILE_SHAPES = [
  "rounded-[28px_12px_28px_12px]",
  "rounded-[12px_28px_12px_28px]",
  "rounded-[24px]",
  "rounded-[32px_32px_14px_14px]",
];

function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { t } = useLang();
  const g = t.gallery;
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const count = photos.length;
  const prev = useCallback(() => onIndex((index - 1 + count) % count), [index, count, onIndex]);
  const next = useCallback(() => onIndex((index + 1) % count), [index, count, onIndex]);

  useEffect(() => {
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  const photo = photos[index];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={g.dialog}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-plum/90 p-3 backdrop-blur-sm [animation:lang-fade_.3s_ease]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- полноразмерный просмотр без обрезки */}
      <img
        key={photo.src}
        src={asset(photo.src)}
        alt={`${g.alt} ${index + 1}`}
        width={photo.width}
        height={photo.height}
        className="max-h-[calc(100dvh-120px)] max-w-full rounded-2xl object-contain shadow-2xl [animation:lang-fade_.35s_ease]"
      />

      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={g.close}
        className="absolute right-3 top-3 grid size-12 place-items-center rounded-full bg-white text-plum transition-transform hover:rotate-90 active:scale-90"
      >
        <X className="size-6" strokeWidth={2.6} />
      </button>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label={g.prev}
            className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum transition-transform hover:-translate-x-0.5 active:scale-90 sm:left-5"
          >
            <ChevronLeft className="size-7" strokeWidth={2.6} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={g.next}
            className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-plum transition-transform hover:translate-x-0.5 active:scale-90 sm:right-5"
          >
            <ChevronRight className="size-7" strokeWidth={2.6} />
          </button>
          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-4 py-1.5 text-sm font-extrabold text-plum" aria-live="polite">
            {index + 1} / {count}
          </p>
        </>
      )}
    </div>,
    document.body,
  );
}

function EmptyGallery({ title, text }: { title: string; text: string }) {
  const tiles = [
    "col-span-2 row-span-2 rounded-[36px_14px_36px_14px] bg-lavender-soft",
    "rounded-full bg-sun-soft",
    "rounded-[14px_30px_14px_30px] bg-peach-soft",
    "rounded-[24px] bg-mist",
    "rounded-[30px_30px_12px_12px] bg-lavender-soft",
  ];
  return (
    <div className="reveal mt-8 grid items-center gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
      <div aria-hidden className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {tiles.map((cls, i) => (
          <div key={i} className={`tile-pattern grid aspect-square place-items-center ${cls} ${i === 4 ? "hidden sm:grid" : ""}`}>
            {i === 0 ? <Camera className="size-10 text-lavender-deep" /> : <ImageIcon className="size-6 text-lavender" />}
          </div>
        ))}
      </div>
      <div className="text-center lg:text-left">
        <p className="text-xl font-black text-plum">{title}</p>
        <p className="mt-2 text-plum-soft">{text}</p>
      </div>
    </div>
  );
}

export function Gallery() {
  const { t } = useLang();
  const g = t.gallery;
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const total = galleryPhotos.length;
  const visible = expanded ? galleryPhotos : galleryPhotos.slice(0, GALLERY_PREVIEW_COUNT);
  const hasMore = total > GALLERY_PREVIEW_COUNT;

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-hidden bg-mist py-14 lg:py-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <Star className="absolute right-[6%] top-12 size-7" color="#FFAA91" />
        <Sparkle className="absolute left-[5%] top-20 size-4" />
        <div className="blob-b absolute -right-24 bottom-0 size-64 bg-lavender-soft/60" />
      </div>

      <div className="container-x">
        <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <div>
            <p className="reveal eyebrow">
              <Camera className="size-4" aria-hidden /> {g.eyebrow}
            </p>
            <h2 id="gallery-title" className="reveal section-title mt-2" style={{ "--d": "60ms" } as React.CSSProperties}>
              {g.title}
            </h2>
          </div>
        </div>

        {total === 0 ? (
          <EmptyGallery title={g.emptyTitle} text={g.emptyText} />
        ) : (
          <>
            {/* Колонки сохраняют пропорции фото — ничего важного не обрезается */}
            <ul className="mt-8 columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
              {visible.map((photo, i) => (
                <li key={photo.src} className="reveal mb-3 break-inside-avoid sm:mb-4" style={{ "--d": `${(i % 4) * 60}ms` } as React.CSSProperties}>
                  <button
                    type="button"
                    onClick={(e) => {
                      lastTrigger.current = e.currentTarget;
                      setOpenIndex(i);
                    }}
                    aria-label={`${g.open}: ${i + 1}`}
                    className={`group relative block w-full overflow-hidden bg-lavender-soft ${TILE_SHAPES[i % TILE_SHAPES.length]}`}
                  >
                    <Image
                      src={asset(photo.src)}
                      alt={`${g.alt} ${i + 1}`}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
                      className="h-auto w-full transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
                    />
                    <span aria-hidden className="absolute inset-0 bg-plum/0 transition-colors duration-300 group-hover:bg-plum/10" />
                  </button>
                </li>
              ))}
            </ul>

            {hasMore && (
              <div className="mt-6 text-center">
                <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} className="btn btn-sun">
                  {expanded ? g.showLess : `${g.showAll} (${total})`}
                  {expanded ? <ChevronUp className="size-5" aria-hidden /> : <ChevronDown className="size-5" aria-hidden />}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {openIndex !== null && <Lightbox photos={galleryPhotos} index={openIndex} onClose={close} onIndex={setOpenIndex} />}
    </section>
  );
}
